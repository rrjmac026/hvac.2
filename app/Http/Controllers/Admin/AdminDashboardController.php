<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\Client;
use App\Models\Invoice;
use App\Models\InventoryItem;
use App\Models\Pet;
use App\Models\User;

class AdminDashboardController extends Controller
{
    public function index()
    {
        $lowStock = InventoryItem::where('is_active', true)
            ->whereColumn('stock_quantity', '<=', 'reorder_threshold');

        return \Inertia\Inertia::render('Admin/Dashboard', [
            'stats' => [
                'Clients' => Client::count(),
                'Pets' => Pet::count(),
                'Active Staff' => User::where('is_active', true)->count(),
                'Low Stock' => (clone $lowStock)->count(),
            ],
            'monthlyRevenue' => (float) Invoice::whereMonth('issued_at', now()->month)
                ->whereYear('issued_at', now()->year)
                ->whereNotIn('status', [Invoice::STATUS_CANCELLED, Invoice::STATUS_DRAFT])
                ->sum('total'),
            'appointments' => Appointment::with(['client', 'pet', 'assignedUser'])
                ->whereDate('scheduled_at', today())
                ->orderBy('scheduled_at')
                ->get()
                ->map(fn ($a) => [
                    'id' => $a->id,
                    'time' => \Carbon\Carbon::parse($a->scheduled_at)->format('g:i A'),
                    'pet' => $a->pet?->name,
                    'client' => trim("{$a->client?->first_name} {$a->client?->last_name}"),
                    'staff' => $a->assignedUser?->full_name,
                    'status' => $a->status,
                ]),
            'invoices' => Invoice::with('client')->latest('issued_at')->limit(5)->get()
                ->map(fn ($i) => [
                    'id' => $i->id,
                    'number' => $i->invoice_number,
                    'client' => $i->client ? "{$i->client->first_name} {$i->client->last_name}" : 'Walk-in',
                    'total' => $i->total,
                    'status' => $i->status,
                ]),
            'lowStockItems' => $lowStock->with('supplier')->orderBy('stock_quantity')->limit(10)->get(),
        ]);
    }
}
