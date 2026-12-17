<?php

use App\Models\User;

$roles = [
    User::ROLE_ADMIN,
    User::ROLE_VET,
    User::ROLE_ASSISTANT,
    User::ROLE_RECEPTIONIST,
];

$matrix = [
    'admin area'              => ['admin.dashboard', [User::ROLE_ADMIN]],
    'point of sale'           => ['pos.index', [User::ROLE_ADMIN, User::ROLE_RECEPTIONIST]],
    'vet records'             => ['vet.medical-records.index', [User::ROLE_ADMIN, User::ROLE_VET]],
    'clients and appointments' => ['clinic.clients.index', [
        User::ROLE_ADMIN, User::ROLE_RECEPTIONIST, User::ROLE_ASSISTANT, User::ROLE_VET,
    ]],
    'front desk invoices'     => ['clinic.invoices.index', [
        User::ROLE_ADMIN, User::ROLE_RECEPTIONIST, User::ROLE_ASSISTANT,
    ]],
];

foreach ($matrix as $area => [$routeName, $allowed]) {
    test("guests are redirected to login for the {$area}", function () use ($routeName) {
        $this->get(route($routeName))->assertRedirect(route('login'));
    });

    foreach ($roles as $role) {
        $can = in_array($role, $allowed, true);

        test("{$role} " . ($can ? 'can' : 'cannot') . " access the {$area}", function () use ($role, $routeName, $can) {
            $user = User::factory()->create(['role' => $role]);

            $status = $this->actingAs($user)->get(route($routeName))->getStatusCode();

            $can ? expect($status)->not->toBe(403) : expect($status)->toBe(403);
        });
    }
}