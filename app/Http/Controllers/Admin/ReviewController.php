<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Review;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ReviewController extends Controller
{
    public const STATUSES = ['Pending', 'Approved', 'Hidden'];

    private function rules(bool $creating): array
    {
        $need = $creating ? 'required' : 'sometimes';

        return [
            'name' => [$need, 'string', 'max:120'],
            'company' => ['sometimes', 'nullable', 'string', 'max:190'],
            'rating' => [$need, 'integer', 'min:1', 'max:5'],
            'message' => [$need, 'string', 'max:1000'],
            'status' => [$need, Rule::in(self::STATUSES)],
        ];
    }

    public function index(): JsonResponse
    {
        return response()->json(Review::query()->latest('id')->limit(1000)->get());
    }

    public function store(Request $request): JsonResponse
    {
        return response()->json(Review::create($request->validate($this->rules(true))), 201);
    }

    public function update(Request $request, Review $review): JsonResponse
    {
        $review->update($request->validate($this->rules(false)));

        return response()->json($review);
    }

    public function destroy(Review $review): JsonResponse
    {
        $review->delete();

        return response()->json(['ok' => true]);
    }
}
