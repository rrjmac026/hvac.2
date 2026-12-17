<?php

namespace App\Http\Controllers\Clinic;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\Client;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class AppointmentController extends Controller
{
    public function index(Request $request)
    {
        $appointments = Appointment::with([
                'client' => fn ($q) => $q->withTrashed(),
                'pet' => fn ($q) => $q->withTrashed(),
                'assignedUser',
            ])
            ->when($request->date, fn ($q, $d) => $q->whereDate('scheduled_at', $d))
            ->when($request->status, fn ($q, $s) => $q->where('status', $s))
            ->latest('scheduled_at')
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Appointments/Index', [
            'appointments' => $appointments,
            'filters'      => $request->only('date', 'status'),
        ]);
    }

    public function create()
    {
        return $this->form();
    }

    public function store(Request $request)
    {
        Appointment::create($this->validated($request));

        return redirect()->route('clinic.appointments.index')->with('success', 'Appointment added.');
    }

    public function show(Appointment $appointment)
    {
        return redirect()->route('clinic.appointments.edit', $appointment);
    }

    public function edit(Appointment $appointment)
    {
        return $this->form($appointment);
    }

    public function update(Request $request, Appointment $appointment)
    {
        $appointment->update($this->validated($request));

        return redirect()->route('clinic.appointments.index')->with('success', 'Appointment updated.');
    }

    public function updateStatus(Request $request, Appointment $appointment)
    {
        $appointment->update($request->validate([
            'status' => ['required', 'in:pending,confirmed,completed,cancelled,no_show'],
        ]));

        return back()->with('success', 'Status updated.');
    }

    public function destroy(Appointment $appointment)
    {
        abort_if(request()->user()->role === 'vet', 403);
        $appointment->delete();

        return redirect()->route('clinic.appointments.index')->with('success', 'Appointment removed.');
    }

    private function form(?Appointment $appointment = null)
    {
        return Inertia::render('Appointments/Form', [
            'appointment' => $appointment ? [
                ...$appointment->toArray(),
                'scheduled_at' => $appointment->scheduled_at->format('Y-m-d\TH:i'),
            ] : null,
            'clients' => Client::with('pets:id,client_id,name')->orderBy('first_name')->get(['id', 'first_name', 'last_name']),
            'staff'   => User::where('is_active', true)->orderBy('first_name')->get(['id', 'first_name', 'last_name', 'role']),
        ]);
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'client_id'        => ['required', Rule::exists('clients', 'id')->whereNull('deleted_at')],
            'pet_id'           => ['required', Rule::exists('pets', 'id')->where('client_id', $request->client_id)->whereNull('deleted_at')],
            'user_id'          => ['nullable', Rule::exists('users', 'id')->whereNull('deleted_at')],
            'scheduled_at'     => ['required', 'date'],
            'duration_minutes' => ['required', 'integer', 'min:5', 'max:480'],
            'reason'           => ['nullable', 'string'],
            'notes'            => ['nullable', 'string'],
        ]);
    }
}