<?php

namespace App\Http\Controllers;

use App\Mail\InquiryReceived;
use App\Models\Inquiry;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

class InquiryController extends Controller
{
    // Saves an inquiry sent from the website forms and emails the company.
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'phone' => ['required', 'string', 'max:30'],
            'email' => ['required', 'email', 'max:190'],
            'company' => ['nullable', 'string', 'max:190'],
            'inquiryType' => ['nullable', 'string', 'max:60'],
            'buildingType' => ['nullable', 'string', 'max:60'],
            'location' => ['nullable', 'string', 'max:190'],
            'floors' => ['nullable', 'integer', 'min:1', 'max:500'],
            'lifts' => ['nullable', 'integer', 'min:1', 'max:200'],
            'message' => ['nullable', 'string', 'max:1000'],
        ]);

        $inquiry = Inquiry::create([
            'reference' => 'HL-'.strtoupper(Str::random(6)),
            'name' => $data['name'],
            'phone' => $data['phone'],
            'email' => $data['email'],
            'company' => $data['company'] ?? null,
            'inquiry_type' => $data['inquiryType'] ?? null,
            'building_type' => $data['buildingType'] ?? null,
            'location' => $data['location'] ?? null,
            'floors' => $data['floors'] ?? null,
            'lifts' => $data['lifts'] ?? null,
            'message' => $data['message'] ?? null,
        ]);

        // A mail problem must never lose the inquiry — it is already saved above.
        try {
            if ($to = config('mail.inquiry_to')) {
                Mail::to($to)->send(new InquiryReceived($inquiry));
            }
        } catch (\Throwable $e) {
            Log::warning('Inquiry email failed: '.$e->getMessage());
        }

        return response()->json(['reference' => $inquiry->reference], 201);
    }
}
