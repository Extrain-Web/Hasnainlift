<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class UserController extends Controller
{
    private function format(User $user): array
    {
        return ['id' => $user->id, 'name' => $user->name, 'email' => $user->email, 'created_at' => $user->created_at?->toIso8601String()];
    }

    public function index(): JsonResponse
    {
        return response()->json(User::query()->orderBy('id')->get()->map(fn ($u) => $this->format($u))->values());
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:190', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        $user = User::create([
            'name' => $data['name'],
            'email' => strtolower($data['email']),
            'password' => $data['password'],
        ]);

        return response()->json($this->format($user), 201);
    }

    public function destroy(Request $request, User $user): JsonResponse
    {
        if ($user->id === $request->user()->id) {
            throw ValidationException::withMessages(['user' => 'You cannot delete your own account.']);
        }
        if (User::count() <= 1) {
            throw ValidationException::withMessages(['user' => 'At least one admin account must remain.']);
        }
        $user->delete();

        return response()->json(['ok' => true]);
    }
}
