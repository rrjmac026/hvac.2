<?php

namespace App\Http\Controllers;

use App\Models\OnlineBooking;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PublicBookingController extends Controller
{
    public function create()
    {
        return Inertia::render('Book');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'first_name'     => ['required', 'string', 'max:255'],
            'last_name'      => ['required', 'string', 'max:255'],
            'phone'          => ['required', 'string', 'max:20'],
            'email'          => ['nullable', 'email', 'max:255'],
            'pet_name'       => ['required', 'string', 'max:255'],
            'species'        => ['required', 'string', 'max:255'],
            'preferred_date' => ['required', 'date', 'after_or_equal:today'],
            'preferred_time' => ['nullable', 'date_format:H:i'],
            'reason'         => ['nullable', 'string', 'max:1000'],
        ]);

        OnlineBooking::create($data + ['status' => OnlineBooking::STATUS_PENDING]);

        return back();
    }
}