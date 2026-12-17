<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Seed one account per email. Safe to run repeatedly.
     */
    public function run(): void
    {
        $accounts = [
            ['lolzkaka12345@gmail.com',               'Lolzkaka',            'Admin',        User::ROLE_ADMIN],
            ['lolzka12345@gmail.com',                 'Lolzka',              'Vet',          User::ROLE_VET],
            ['namisan123@gmail.com',                  'Namisan',             'Vet',          User::ROLE_VET],
            ['eatmybullet17@gmail.com',               'Eatmybullet',         'Assistant',    User::ROLE_ASSISTANT],
            ['prototypecapstone@gmail.com',           'Prototype',           'Receptionist', User::ROLE_RECEPTIONIST],
            ['macalutasreyramesesjudeiii@gmail.com',  'Rey Rameses Jude III', 'Macalutas',   User::ROLE_ADMIN],
            ['1901102366@student.buksu.edu.ph',       'Student',             'Receptionist', User::ROLE_RECEPTIONIST],
        ];

        foreach ($accounts as [$email, $firstName, $lastName, $role]) {
            $user = User::withTrashed()->firstOrNew(['email' => $email]);

            $user->forceFill([
                'first_name'        => $firstName,
                'last_name'         => $lastName,
                'password'          => 'password', // hashed by the User model cast
                'role'              => $role,
                'is_active'         => true,
                'email_verified_at' => $user->email_verified_at ?? now(),
                'deleted_at'        => null,
            ])->save();
        }
    }
}