<?php

namespace App\Providers;

use App\Models\InventoryItem;
use App\Models\Invoice;
use App\Models\PurchaseOrder;
use App\Models\Supplier;
use App\Models\User;
use App\Observers\AuditObserver;
use Illuminate\Auth\Events\Login;
use Illuminate\Auth\Events\Logout;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Audit logging: created / updated / deleted
        User::observe(AuditObserver::class);
        Supplier::observe(AuditObserver::class);
        InventoryItem::observe(AuditObserver::class);
        PurchaseOrder::observe(AuditObserver::class);
        Invoice::observe(AuditObserver::class);

        // Audit logging: login / logout
        Event::listen(Login::class, fn (Login $event) => AuditObserver::record('login', null, null, null, $event->user));
        Event::listen(Logout::class, fn (Logout $event) => AuditObserver::record('logout', null, null, null, $event->user));
    }
}