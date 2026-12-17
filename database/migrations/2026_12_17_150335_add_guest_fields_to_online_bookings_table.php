<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('online_bookings', function (Blueprint $table) {
            $table->unsignedBigInteger('client_id')->nullable()->change();
            $table->unsignedBigInteger('pet_id')->nullable()->change();
            $table->string('first_name')->nullable();
            $table->string('last_name')->nullable();
            $table->string('phone', 20)->nullable();
            $table->string('email')->nullable();
            $table->string('pet_name')->nullable();
            $table->string('species')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('online_bookings', function (Blueprint $table) {
            $table->dropColumn(['first_name', 'last_name', 'phone', 'email', 'pet_name', 'species']);
        });
    }
};