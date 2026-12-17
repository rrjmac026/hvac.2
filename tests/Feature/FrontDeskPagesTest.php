<?php

use App\Models\Appointment;
use App\Models\Client;
use App\Models\Invoice;
use App\Models\Message;
use App\Models\OnlineBooking;
use App\Models\Pet;
use App\Models\User;
use Illuminate\Support\Facades\DB;

function frontDeskSetup(string $role): array
{
    $user   = User::factory()->create(['role' => $role]);
    $client = Client::create(['first_name' => 'Maria', 'last_name' => 'Santos']);
    $pet    = Pet::create(['client_id' => $client->id, 'name' => 'Rex', 'species' => 'dog']);

    return [$user, $client, $pet];
}

foreach ([User::ROLE_RECEPTIONIST, User::ROLE_ASSISTANT] as $role) {
    test("{$role} can add, edit and remove clients and pets", function () use ($role) {
        [$user, $client, $pet] = frontDeskSetup($role);
        $this->actingAs($user);

        $this->get(route('clinic.clients.index'))->assertOk();
        $this->get(route('clinic.clients.create'))->assertOk();

        $this->post(route('clinic.clients.store'), ['first_name' => 'Juan', 'last_name' => 'Cruz'])
            ->assertSessionHasNoErrors();
        $new = Client::where('first_name', 'Juan')->firstOrFail();

        $this->get(route('clinic.clients.show', $new))->assertOk();
        $this->get(route('clinic.clients.edit', $new))->assertOk();
        $this->put(route('clinic.clients.update', $new), ['first_name' => 'Juan', 'last_name' => 'Dela Cruz'])
            ->assertSessionHasNoErrors();
        expect($new->fresh()->last_name)->toBe('Dela Cruz');

        $this->get(route('clinic.clients.pets.create', $client))->assertOk();
        $this->post(route('clinic.clients.pets.store', $client), ['name' => 'Milo', 'species' => 'cat'])
            ->assertSessionHasNoErrors();
        expect($client->pets()->count())->toBe(2);

        $this->get(route('clinic.pets.edit', $pet))->assertOk();
        $this->put(route('clinic.pets.update', $pet), ['name' => 'Rexy', 'species' => 'dog'])
            ->assertSessionHasNoErrors();
        expect($pet->fresh()->name)->toBe('Rexy');

        $this->delete(route('clinic.pets.destroy', $pet));
        $this->assertSoftDeleted($pet);

        $this->delete(route('clinic.clients.destroy', $new));
        $this->assertSoftDeleted($new);
    });

    test("{$role} can book, edit, update the status of and remove an appointment", function () use ($role) {
        [$user, $client, $pet] = frontDeskSetup($role);
        $this->actingAs($user);

        $payload = [
            'client_id'        => $client->id,
            'pet_id'           => $pet->id,
            'scheduled_at'     => '2026-12-20 10:00',
            'duration_minutes' => 30,
            'reason'           => 'Checkup',
        ];

        $this->get(route('clinic.appointments.index'))->assertOk();
        $this->get(route('clinic.appointments.create'))->assertOk();

        $this->post(route('clinic.appointments.store'), $payload)->assertSessionHasNoErrors();
        $appointment = Appointment::firstOrFail();

        $this->get(route('clinic.appointments.index'))->assertOk();
        $this->get(route('clinic.appointments.edit', $appointment))->assertOk();

        $this->put(route('clinic.appointments.update', $appointment), $payload + ['notes' => 'Updated'])
            ->assertSessionHasNoErrors();

        $this->patch(route('clinic.appointments.status', $appointment), ['status' => 'confirmed'])
            ->assertSessionHasNoErrors();
        expect($appointment->fresh()->status)->toBe('confirmed');

        $this->delete(route('clinic.appointments.destroy', $appointment));
        $this->assertSoftDeleted($appointment);
    });

    test("{$role} can approve and reject online bookings", function () use ($role) {
        [$user, $client, $pet] = frontDeskSetup($role);
        $this->actingAs($user);

        $make = fn () => OnlineBooking::create([
            'client_id'      => $client->id,
            'pet_id'         => $pet->id,
            'preferred_date' => '2026-12-20',
            'preferred_time' => '10:00',
            'reason'         => 'Vaccine',
            'status'         => OnlineBooking::STATUS_PENDING,
        ]);

        $this->get(route('clinic.online-bookings.index'))->assertOk();

        $toApprove = $make();
        $this->patch(route('clinic.online-bookings.approve', $toApprove))->assertSessionHasNoErrors();
        expect($toApprove->fresh()->status)->toBe(OnlineBooking::STATUS_APPROVED);
        expect(Appointment::count())->toBe(1);

        $toReject = $make();
        $this->patch(route('clinic.online-bookings.reject', $toReject), ['rejection_reason' => 'Fully booked'])
            ->assertSessionHasNoErrors();
        expect($toReject->fresh()->status)->toBe(OnlineBooking::STATUS_REJECTED);
    });

    test("{$role} can list and view invoices", function () use ($role) {
        [$user, $client] = frontDeskSetup($role);

        $invoice = Invoice::create([
            'client_id'      => $client->id,
            'invoice_number' => 'INV-TEST-0001',
            'issued_at'      => now(),
            'due_date'       => now()->toDateString(),
            'subtotal'       => 100,
            'discount'       => 0,
            'tax'            => 0,
            'total'          => 100,
            'amount_paid'    => 100,
            'status'         => Invoice::STATUS_PAID,
        ]);

        $this->actingAs($user)->get(route('clinic.invoices.index'))->assertOk();
        $this->actingAs($user)->get(route('clinic.invoices.show', $invoice))->assertOk();
    });

    test("{$role} can add and remove reminders", function () use ($role) {
        [$user, $client] = frontDeskSetup($role);
        $this->actingAs($user);

        $this->get(route('clinic.reminders.index'))->assertOk();

        $this->post(route('clinic.reminders.store'), [
            'client_id'    => $client->id,
            'type'         => 'appointment',
            'channel'      => 'sms',
            'message'      => 'See you tomorrow',
            'scheduled_at' => now()->addDay()->toDateTimeString(),
        ])->assertSessionHasNoErrors();

        expect(DB::table('reminders')->count())->toBe(1);
        $id = DB::table('reminders')->value('id');

        $this->get(route('clinic.reminders.index'))->assertOk();
        $this->delete(route('clinic.reminders.destroy', $id));

        expect(DB::table('reminders')->count())->toBe(0);
    });

    test("{$role} can read and send messages", function () use ($role) {
        [$user, $client] = frontDeskSetup($role);
        $this->actingAs($user);

        $incoming = Message::create([
            'client_id'   => $client->id,
            'sender_type' => Message::SENDER_TYPE_CLIENT,
            'sender_id'   => $client->id,
            'body'        => 'Is my dog ready?',
            'is_read'     => false,
        ]);

        $this->get(route('clinic.messages.index'))->assertOk();
        $this->get(route('clinic.messages.show', $client))->assertOk();
        expect($incoming->fresh()->is_read)->toBeTrue();

        $this->post(route('clinic.messages.send', $client), ['body' => 'Yes, come by at 3.'])
            ->assertSessionHasNoErrors();
        expect(Message::where('client_id', $client->id)->count())->toBe(2);
    });

    test("{$role} dashboard loads", function () use ($role) {
        [$user] = frontDeskSetup($role);

        $this->actingAs($user)->get(route('dashboard'))->assertOk();
    });
}