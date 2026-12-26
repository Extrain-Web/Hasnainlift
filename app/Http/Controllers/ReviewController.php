<?php

namespace App\Http\Controllers;

use App\Models\Review;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    // Approved reviews only, with the average of all of them
    public function index(): JsonResponse
    {
        $approved = Review::query()->where('status', 'Approved');

        return response()->json([
            'count' => (clone $approved)->count(),
            'average' => round((float) (clone $approved)->avg('rating'), 1),
            'items' => $approved->latest('id')->limit(60)->get()->map(fn (Review $r) => [
                'id' => $r->id,
                'name' => $r->name,
                'company' => $r->company,
                'rating' => $r->rating,
                'message' => $r->message,
                'created_at' => $r->created_at?->toIso8601String(),
            ])->values(),
        ]);
    }

    // A visitor's review is stored as Pending; an admin decides whether it is shown
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'company' => ['nullable', 'string', 'max:190'],
            'rating' => ['required', 'integer', 'min:1', 'max:5'],
            'message' => ['required', 'string', 'min:5', 'max:1000'],
        ]);

        // Hidden field that people never see: only spam bots fill it in
        if (! $request->filled('website')) {
            Review::create([...$data, 'status' => 'Pending']);
        }

        return response()->json(['ok' => true], 201);
    }
}
