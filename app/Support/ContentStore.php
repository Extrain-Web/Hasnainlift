<?php

namespace App\Support;

use App\Models\SiteContent;
use Illuminate\Support\Facades\Cache;

// Reads/writes the admin-edited website content (flat key => value map).
class ContentStore
{
    private const CACHE_KEY = 'site_content_v1';

    /** All saved overrides, e.g. ['home.hero.title' => 'Hello', 'faq.items' => [...]] */
    public static function all(): array
    {
        try {
            return Cache::rememberForever(self::CACHE_KEY, function () {
                return SiteContent::query()->get()
                    ->mapWithKeys(fn ($row) => [$row->key => json_decode($row->value ?? 'null', true)])
                    ->filter(fn ($value) => $value !== null)
                    ->all();
            });
        } catch (\Throwable $e) {
            // Database not ready (e.g. before migrations) — the site still works with its built-in defaults.
            return [];
        }
    }

    /** Save many values; a null value removes the override (back to the default). */
    public static function save(array $values): void
    {
        foreach ($values as $key => $value) {
            if ($value === null) {
                SiteContent::where('key', $key)->delete();
            } else {
                SiteContent::updateOrCreate(['key' => $key], ['value' => json_encode($value, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)]);
            }
        }
        Cache::forget(self::CACHE_KEY);
    }
}
