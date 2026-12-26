<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Support\ContentStore;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class ContentController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json((object) ContentStore::all());
    }

    public function update(Request $request): JsonResponse
    {
        $values = $request->input('values');
        if (! is_array($values) || count($values) > 400) {
            throw ValidationException::withMessages(['values' => 'Invalid content payload.']);
        }

        foreach ($values as $key => $value) {
            if (! is_string($key) || ! preg_match('/^[A-Za-z0-9_]+(\.[A-Za-z0-9_]+)+$/', $key) || strlen($key) > 190) {
                throw ValidationException::withMessages(['values' => "Invalid content key: {$key}"]);
            }
            if ($value !== null && ! is_string($value) && ! is_array($value)) {
                throw ValidationException::withMessages(['values' => "Invalid value for {$key}"]);
            }
            if (strlen(json_encode($value)) > 500000) {
                throw ValidationException::withMessages(['values' => "{$key} is too large."]);
            }
        }

        ContentStore::save($values);

        return response()->json(['ok' => true]);
    }
}
