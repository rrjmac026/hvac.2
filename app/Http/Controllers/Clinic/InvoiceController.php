<?php

namespace App\Http\Controllers\Clinic;

use App\Http\Controllers\Controller;
use App\Models\Invoice;
use Illuminate\Http\Request;
use Inertia\Inertia;

class InvoiceController extends Controller
{
    public function index(Request $request)
    {
        $invoices = Invoice::with(['client' => fn ($q) => $q->withTrashed()])
            ->when($request->search, fn ($q, $s) => $q->where(fn ($w) => $w
                ->where('invoice_number', 'like', "%{$s}%")
                ->orWhereHas('client', fn ($c) => $c
                    ->where('first_name', 'like', "%{$s}%")
                    ->orWhere('last_name', 'like', "%{$s}%"))))
            ->when($request->status, fn ($q, $s) => $q->where('status', $s))
            ->latest('id')
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Invoices/Index', [
            'invoices' => $invoices,
            'filters'  => $request->only('search', 'status'),
        ]);
    }

    public function show(Invoice $invoice)
    {
        $invoice->load(['client' => fn ($q) => $q->withTrashed(), 'items', 'payments']);

        return Inertia::render('Invoices/Show', ['invoice' => $invoice]);
    }
}