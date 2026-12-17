<?php

use App\Models\AuditLog;
use App\Models\Supplier;
use App\Models\User;

test('creating a supplier writes a created audit log', function () {
    $admin = User::factory()->create(['role' => User::ROLE_ADMIN]);

    $this->actingAs($admin)->post(route('admin.suppliers.store'), [
        'name'      => 'Acme Vet Supply',
        'is_active' => true,
    ]);

    $log = AuditLog::where('action', 'created')
        ->where('auditable_type', Supplier::class)
        ->first();

    expect($log)->not->toBeNull();
    expect($log->user_id)->toBe($admin->id);
    expect($log->new_values['name'])->toBe('Acme Vet Supply');
});

test('updating a supplier logs old and new values', function () {
    $admin    = User::factory()->create(['role' => User::ROLE_ADMIN]);
    $supplier = Supplier::create(['name' => 'Old Name', 'is_active' => true]);

    $this->actingAs($admin)->put(route('admin.suppliers.update', $supplier), [
        'name'      => 'New Name',
        'is_active' => true,
    ]);

    $log = AuditLog::where('action', 'updated')
        ->where('auditable_type', Supplier::class)
        ->firstOrFail();

    expect($log->old_values['name'])->toBe('Old Name');
    expect($log->new_values['name'])->toBe('New Name');
});

test('passwords are never written to the audit log', function () {
    User::factory()->create();

    $log = AuditLog::where('action', 'created')
        ->where('auditable_type', User::class)
        ->firstOrFail();

    expect($log->new_values)->not->toHaveKey('password');
    expect($log->new_values)->not->toHaveKey('remember_token');
});

test('login and logout are logged', function () {
    $user = User::factory()->create(['role' => User::ROLE_VET]);

    $this->post('/login', ['email' => $user->email, 'password' => 'password']);
    $this->post('/logout');

    expect(AuditLog::where('action', 'login')->where('user_id', $user->id)->exists())->toBeTrue();
    expect(AuditLog::where('action', 'logout')->where('user_id', $user->id)->exists())->toBeTrue();
});