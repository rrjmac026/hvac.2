<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Models\Diagnosis;
use App\Models\Message;
use App\Models\OnlineBooking;
use App\Models\Vaccination;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        if ($user->isAdmin()) {
            return redirect()->route('admin.dashboard');
        }

        $appointments = Appointment::with([
                'client' => fn ($q) => $q->withTrashed(),
                'pet' => fn ($q) => $q->withTrashed(),
            ])
            ->whereDate('scheduled_at', today())
            ->where('status', '!=', Appointment::STATUS_CANCELLED)
            ->when($user->isVet(), fn ($q) => $q->where(fn ($w) => $w
                ->where('user_id', $user->id)
                ->orWhereNull('user_id')))
            ->orderBy('scheduled_at')
            ->get();

        $stats = $user->isVet()
            ? [
                ['Vaccines due in 7 days', Vaccination::whereBetween('next_due_date', [
                    today()->toDateString(), today()->addDays(7)->toDateString(),
                ])->count()],
                ['Active diagnoses', Diagnosis::where('status', 'active')->count()],
            ]
            : [
                ['Pending bookings', OnlineBooking::where('status', OnlineBooking::STATUS_PENDING)->count()],
                ['Unread messages', Message::where('sender_type', Message::SENDER_TYPE_CLIENT)->where('is_read', false)->count()],
            ];

        return Inertia::render('Dashboard', [
            'appointments' => $appointments,
            'stats'        => [["Today's appointments", $appointments->count()], ...$stats],
        ]);
    }
}