<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Inquiry;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class InquiryController extends Controller
{
    public const STATUSES = ['New', 'Contacted', 'Quoted', 'Won', 'Lost'];

    public static function format(Inquiry $inquiry): array
    {
        return [
            'id' => $inquiry->id,
            'reference' => $inquiry->reference,
            'name' => $inquiry->name,
            'phone' => $inquiry->phone,
            'email' => $inquiry->email,
            'company' => $inquiry->company,
            'inquiry_type' => $inquiry->inquiry_type,
            'building_type' => $inquiry->building_type,
            'location' => $inquiry->location,
            'floors' => $inquiry->floors,
            'lifts' => $inquiry->lifts,
            'message' => $inquiry->message,
            'status' => $inquiry->status,
            'created_at' => $inquiry->created_at?->toIso8601String(),
        ];
    }

    public function index(): JsonResponse
    {
        return response()->json(
            Inquiry::query()->latest('id')->limit(1000)->get()->map(fn ($i) => self::format($i))->values()
        );
    }

    public function update(Request $request, Inquiry $inquiry): JsonResponse
    {
        $data = $request->validate(['status' => ['required', Rule::in(self::STATUSES)]]);
        $inquiry->update($data);

        return response()->json(self::format($inquiry));
    }

    public function destroy(Inquiry $inquiry): JsonResponse
    {
        $inquiry->delete();

        return response()->json(['ok' => true]);
    }
}
