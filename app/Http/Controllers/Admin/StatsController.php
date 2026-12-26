<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Inquiry;
use App\Models\Review;
use Illuminate\Http\JsonResponse;

class StatsController extends Controller
{
    public function __invoke(): JsonResponse
    {
        $byStatus = array_fill_keys(InquiryController::STATUSES, 0);
        foreach (Inquiry::query()->selectRaw('status, count(*) as total')->groupBy('status')->get() as $row) {
            $byStatus[$row->status] = (int) $row->total;
        }

        // last 6 calendar months (counted in PHP so it works on SQLite and MySQL)
        $start = now()->startOfMonth()->subMonths(5);
        $monthly = [];
        for ($i = 0; $i < 6; $i++) {
            $monthly[$start->copy()->addMonths($i)->format('Y-m')] = ['month' => $start->copy()->addMonths($i)->format('M'), 'value' => 0];
        }
        foreach (Inquiry::query()->where('created_at', '>=', $start)->get(['created_at']) as $row) {
            $key = $row->created_at->format('Y-m');
            if (isset($monthly[$key])) {
                $monthly[$key]['value']++;
            }
        }

        return response()->json([
            'total' => array_sum($byStatus),
            'new' => $byStatus['New'],
            'pendingReviews' => Review::query()->where('status', 'Pending')->count(),
            'byStatus' => $byStatus,
            'monthly' => array_values($monthly),
            'recent' => Inquiry::query()->latest('id')->limit(5)->get()->map(fn ($i) => InquiryController::format($i))->values(),
        ]);
    }
}
