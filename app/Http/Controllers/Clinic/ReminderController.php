<?php

namespace App\Http\Controllers\Clinic;

use App\Http\Controllers\Controller;
use App\Models\Client;
use App\Models\Reminder;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReminderController extends Controller
{
    public function index()
    {
        return Inertia::render('Reminders/Index', [
            'reminders' => Reminder::with(['client' => fn ($q) => $q->withTrashed()])
                ->latest('scheduled_at')->paginate(15),
            'clients' => Client::orderBy('first_name')->get(['id', 'first_name', 'last_name']),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'client_id'    => ['required', 'exists:clients,id'],
            'type'         => ['required', 'in:appointment,vaccination,follow_up,reorder'],
            'channel'      => ['required', 'in:sms,email'],
            'message'      => ['required', 'string', 'max:500'],
            'scheduled_at' => ['required', 'date', 'after:now'],
        ]);

        Reminder::create($data);

        return back()->with('success', 'Reminder saved.');
    }

    public function destroy(Reminder $reminder)
    {
        $reminder->delete();

        return back()->with('success', 'Reminder removed.');
    }
}