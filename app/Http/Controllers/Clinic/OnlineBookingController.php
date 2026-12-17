<?php

namespace App\Http\Controllers\Clinic;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\OnlineBooking;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class OnlineBookingController extends Controller
{
    public function index()
    {
        return Inertia::render('OnlineBookings/Index', [
            'bookings' => OnlineBooking::with([
                    'client' => fn ($q) => $q->withTrashed(),
                    'pet' => fn ($q) => $q->withTrashed(),
                ])
                ->latest('id')->paginate(15),
        ]);
    }

    public function show(OnlineBooking $onlineBooking)
    {
        return redirect()->route('clinic.online-bookings.index');
    }

    public function approve(Request $request, OnlineBooking $onlineBooking)
    {
        DB::transaction(function () use ($request, $onlineBooking) {
            $booking = OnlineBooking::lockForUpdate()->findOrFail($onlineBooking->id);
            abort_unless($booking->status === OnlineBooking::STATUS_PENDING, 409, 'Already reviewed.');

            $appointment = Appointment::create([
                'client_id'         => $booking->client_id,
                'pet_id'            => $booking->pet_id,
                'scheduled_at'      => $booking->preferred_date->format('Y-m-d') . ' ' . ($booking->preferred_time ?? '09:00'),
                'status'            => Appointment::STATUS_CONFIRMED,
                'reason'            => $booking->reason,
                'is_online_booking' => true,
            ]);

            $booking->update([
                'status'         => OnlineBooking::STATUS_APPROVED,
                'appointment_id' => $appointment->id,
                'reviewed_by'    => $request->user()->id,
                'reviewed_at'    => now(),
            ]);
        });

        return back()->with('success', 'Booking approved and appointment created.');
    }

    public function reject(Request $request, OnlineBooking $onlineBooking)
    {
        $data = $request->validate(['rejection_reason' => ['required', 'string', 'max:500']]);
        abort_unless($onlineBooking->status === OnlineBooking::STATUS_PENDING, 409, 'Already reviewed.');

        $onlineBooking->update($data + [
            'status'      => OnlineBooking::STATUS_REJECTED,
            'reviewed_by' => $request->user()->id,
            'reviewed_at' => now(),
        ]);

        return back()->with('success', 'Booking rejected.');
    }
}