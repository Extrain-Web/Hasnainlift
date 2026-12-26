<?php

namespace Tests\Feature;

use App\Models\Inquiry;
use App\Models\Review;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Tests\TestCase;

class AdminApiTest extends TestCase
{
    use RefreshDatabase;

    private function admin(): User
    {
        return User::factory()->create(['email' => 'hasnainlift.bd@gmail.com', 'password' => 'secret-pass-123']);
    }

    public function test_admin_endpoints_require_login(): void
    {
        $this->getJson('/api/admin/content')->assertUnauthorized();
        $this->putJson('/api/admin/content', ['values' => []])->assertUnauthorized();
        $this->getJson('/api/admin/inquiries')->assertUnauthorized();
        $this->getJson('/api/admin/me')->assertUnauthorized();
    }

    public function test_login_with_wrong_and_right_password(): void
    {
        $this->admin();
        $this->postJson('/api/admin/login', ['email' => 'hasnainlift.bd@gmail.com', 'password' => 'wrong'])->assertStatus(422);
        $this->postJson('/api/admin/login', ['email' => 'hasnainlift.bd@gmail.com', 'password' => 'secret-pass-123'])
            ->assertOk()->assertJsonPath('email', 'hasnainlift.bd@gmail.com');
        $this->getJson('/api/admin/me')->assertOk();
    }

    public function test_content_can_be_saved_reset_and_is_embedded_in_the_page(): void
    {
        Cache::flush();
        $this->actingAs($this->admin());

        $this->putJson('/api/admin/content', ['values' => [
            'home.hero.title' => 'Brand new heading',
            'home.hero.imageAlt' => 'Alt text',
            'faq.items' => [['question' => 'Q', 'answer' => 'A']],
        ]])->assertOk();

        $this->assertSame('Brand new heading', $this->getJson('/api/content')->json()['home.hero.title']);
        $this->get('/')->assertOk()->assertSee('Brand new heading', false);

        $this->putJson('/api/admin/content', ['values' => ['home.hero.title' => null]])->assertOk();
        $this->assertArrayNotHasKey('home.hero.title', $this->getJson('/api/content')->json());
    }

    public function test_invalid_content_keys_are_rejected(): void
    {
        $this->actingAs($this->admin());
        $this->putJson('/api/admin/content', ['values' => ['Bad Key!' => 'x']])->assertStatus(422);
    }

    public function test_inquiry_status_can_be_updated(): void
    {
        $this->actingAs($this->admin());
        $inquiry = Inquiry::create([
            'reference' => 'HL-TEST01', 'name' => 'A', 'phone' => '017', 'email' => 'a@example.com',
        ]);
        $this->patchJson("/api/admin/inquiries/{$inquiry->id}", ['status' => 'Quoted'])->assertOk()->assertJsonPath('status', 'Quoted');
        $this->patchJson("/api/admin/inquiries/{$inquiry->id}", ['status' => 'Nonsense'])->assertStatus(422);
        $this->getJson('/api/admin/stats')->assertOk()->assertJsonPath('total', 1);
    }

    public function test_public_inquiry_form_stores_an_inquiry(): void
    {
        $this->postJson('/api/inquiries', ['name' => 'Rahim', 'phone' => '01700000000', 'email' => 'r@example.com'])
            ->assertCreated()->assertJsonStructure(['reference']);
        $this->assertDatabaseCount('inquiries', 1);
    }

    public function test_admins_can_be_added_and_protected_from_self_delete(): void
    {
        $me = $this->admin();
        $this->actingAs($me);

        $created = $this->postJson('/api/admin/users', [
            'name' => 'Second Admin', 'email' => 'second@example.com',
            'password' => 'another-pass-1', 'password_confirmation' => 'another-pass-1',
        ])->assertCreated()->json();

        $this->deleteJson("/api/admin/users/{$me->id}")->assertStatus(422);
        $this->deleteJson("/api/admin/users/{$created['id']}")->assertOk();
    }

    public function test_sitemap_lists_visible_custom_pages(): void
    {
        Cache::flush();
        $this->actingAs($this->admin());
        $this->putJson('/api/admin/content', ['values' => ['pages.custom' => [
            ['title' => 'Careers', 'slug' => 'careers', 'show' => 'yes'],
            ['title' => 'Hidden', 'slug' => 'secret', 'show' => 'no'],
        ]]])->assertOk();

        $this->get('/sitemap.xml')->assertOk()->assertSee('/careers', false)->assertDontSee('/secret', false);
    }

    public function test_sitemap_lists_product_and_service_pages(): void
    {
        Cache::flush();
        $this->actingAs($this->admin());
        $this->putJson('/api/admin/content', ['values' => ['products.items' => [
            ['name' => 'Villa Lift', 'visible' => 'yes'],
            ['name' => 'Villa Lift', 'visible' => 'yes'],
            ['name' => 'Old Lift', 'visible' => 'no'],
        ]]])->assertOk();

        // Product details pages are off until an admin turns them on
        $this->get('/sitemap.xml')->assertOk()->assertSee('/drawings<', false)->assertDontSee('villa-lift', false);
        $this->putJson('/api/admin/content', ['values' => ['products.detail.show' => 'yes']])->assertOk();

        $this->get('/sitemap.xml')->assertOk()
            ->assertSee('/products/villa-lift<', false)->assertSee('/products/villa-lift-2<', false)
            ->assertDontSee('old-lift', false)->assertSee('/services/maintenance-amc<', false);
    }

    public function test_a_visitor_review_is_public_only_after_approval(): void
    {
        // A visitor cannot approve their own review
        $this->postJson('/api/reviews', ['name' => 'Rahim', 'rating' => 5, 'message' => 'Very smooth lift.', 'status' => 'Approved'])->assertCreated();
        $this->getJson('/api/reviews')->assertOk()->assertJsonPath('count', 0);

        $review = Review::sole();
        $this->patchJson("/api/admin/reviews/{$review->id}", ['status' => 'Approved'])->assertUnauthorized();

        $this->actingAs($this->admin());
        $this->getJson('/api/admin/stats')->assertJsonPath('pendingReviews', 1);
        $this->patchJson("/api/admin/reviews/{$review->id}", ['status' => 'Approved'])->assertOk();
        $this->getJson('/api/reviews')->assertJsonPath('count', 1)->assertJsonPath('items.0.name', 'Rahim');

        $this->deleteJson("/api/admin/reviews/{$review->id}")->assertOk();
        $this->getJson('/api/reviews')->assertJsonPath('count', 0);
    }

    public function test_bad_and_spam_reviews_are_not_stored(): void
    {
        $this->postJson('/api/reviews', ['name' => 'X', 'rating' => 9, 'message' => 'Too many stars'])->assertStatus(422);
        $this->postJson('/api/reviews', ['name' => 'Bot', 'rating' => 5, 'message' => 'Buy now please', 'website' => 'http://spam.test'])->assertCreated();
        $this->assertSame(0, Review::count());
    }
}
