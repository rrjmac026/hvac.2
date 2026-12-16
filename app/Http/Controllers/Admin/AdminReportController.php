<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\Client;
use App\Models\Invoice;
use App\Models\InvoiceItem;
use App\Models\Payment;
use App\Models\Pet;
use Illuminate\Http\Request;

class AdminReportController extends Controller
{
    private function range(Request $request): array
    {
        return [
            ($request->date('from') ?? now()->startOfMonth())->startOfDay(),
            ($request->date('to') ?? now()->endOfMonth())->endOfDay(),
        ];
    }

    public function financial(Request $request)
    {
        [$from, $to] = $this->range($request);
        $valid = fn ($q) => $q->whereBetween('issued_at', [$from, $to])
            ->whereNotIn('status', [Invoice::STATUS_DRAFT, Invoice::STATUS_CANCELLED]);
        $invoices = Invoice::where($valid)->get();

        return \Inertia\Inertia::render('Admin/Reports/Financial', [
            'from' => $from->toDateString(),
            'to' => $to->toDateString(),
            'summary' => [
                'gross_sales' => $invoices->sum('total'),
                'total_collected' => $invoices->sum('amount_paid'),
                'total_balance' => $invoices->sum(fn ($i) => $i->total - $i->amount_paid),
                'total_discount' => $invoices->sum('discount'),
                'invoice_count' => $invoices->count(),
            ],
            'byPaymentMethod' => Payment::whereBetween('paid_at', [$from, $to])
                ->whereHas('invoice', fn ($q) => $q->where('status', '!=', Invoice::STATUS_CANCELLED))
                ->selectRaw('payment_method, SUM(amount) as total, COUNT(*) as count')
                ->groupBy('payment_method')->get(),
            'dailyRevenue' => Invoice::where($valid)
                ->selectRaw('DATE(issued_at) as date, SUM(total) as revenue, COUNT(*) as transactions')
                ->groupBy('date')->orderBy('date')->get(),
            'topItems' => InvoiceItem::whereHas('invoice', $valid)
                ->selectRaw('description, SUM(quantity) as total_qty, SUM(subtotal) as total_sales')
                ->groupBy('description')->orderByDesc('total_sales')->limit(10)->get(),
        ]);
    }

    public function appointments(Request $request)
    {
        [$from, $to] = $this->range($request);
        $list = Appointment::with(['client', 'pet', 'assignedUser'])
            ->whereBetween('scheduled_at', [$from, $to])->orderBy('scheduled_at')->get();
        $hour = fn ($a) => \Carbon\Carbon::parse($a->scheduled_at)->format('H:00');

        return \Inertia\Inertia::render('Admin/Reports/Appointments', [
            'from' => $from->toDateString(),
            'to' => $to->toDateString(),
            'summary' => [
                'total' => $list->count(),
                'completed' => $list->where('status', Appointment::STATUS_COMPLETED)->count(),
                'cancelled' => $list->where('status', Appointment::STATUS_CANCELLED)->count(),
                'no_show' => $list->where('status', Appointment::STATUS_NO_SHOW)->count(),
                'pending' => $list->where('status', Appointment::STATUS_PENDING)->count(),
            ],
            'byHour' => $list->groupBy($hour)->sortKeys()
                ->map(fn ($group, $h) => ['hour' => $h, 'count' => $group->count()])->values(),
            'appointments' => $list->map(fn ($a) => [
                'schedule' => \Carbon\Carbon::parse($a->scheduled_at)->format('M d, Y g:i A'),
                'pet' => $a->pet?->name,
                'client' => trim("{$a->client?->first_name} {$a->client?->last_name}"),
                'staff' => $a->assignedUser?->full_name,
                'status' => $a->status,
            ]),
        ]);
    }

    public function inventory(Request $request)
    {
        [$from, $to] = $this->range($request);
        $items = fn () => \App\Models\InventoryItem::where('is_active', true);
        $movement = \App\Models\StockMovement::class;

        return \Inertia\Inertia::render('Admin/Reports/Inventory', [
            'from' => $from->toDateString(),
            'to' => $to->toDateString(),
            'lowStock' => $items()->whereColumn('stock_quantity', '<=', 'reorder_threshold')
                ->orderBy('stock_quantity')->get(),
            'expiring' => $items()->whereNotNull('expiry_date')
                ->whereDate('expiry_date', '<=', now()->addDays(90))->orderBy('expiry_date')->get(),
            'movements' => $movement::with(['inventoryItem', 'performedBy'])
                ->whereBetween('created_at', [$from, $to])->latest()->paginate(20)->withQueryString(),
            'topConsumed' => $movement::where('type', $movement::TYPE_OUT)
                ->whereBetween('created_at', [$from, $to])
                ->selectRaw('inventory_item_id, SUM(quantity) as total_consumed')
                ->groupBy('inventory_item_id')->with('inventoryItem')
                ->orderByDesc('total_consumed')->limit(10)->get(),
        ]);
    }

    /**
     * Client & pet statistics.
     */
    public function clients(Request $request)
    {
        $from = $request->date('from') ?? now()->startOfMonth();
        $to   = $request->date('to')   ?? now()->endOfMonth();

        $newClients = Client::whereBetween('created_at', [$from, $to])->count();
        $newPets    = Pet::whereBetween('created_at', [$from, $to])->count();

        $petsBySpecies = Pet::selectRaw('species, COUNT(*) as count')
            ->groupBy('species')
            ->orderByDesc('count')
            ->get();

        // Clients with most visits
        $topClients = Client::withCount(['appointments' => fn ($q) =>
                $q->whereBetween('scheduled_at', [$from, $to])
                  ->where('status', Appointment::STATUS_COMPLETED)
            ])
            ->orderByDesc('appointments_count')
            ->limit(10)
            ->get();

        return view('admin.reports.clients', compact(
            'newClients', 'newPets', 'petsBySpecies', 'topClients', 'from', 'to'
        ));
    }
}
