<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Supplier;
use Illuminate\Http\Request;

class AdminSupplierController extends Controller
{
    public function index(Request $request)
    {
        $suppliers = Supplier::withCount('inventoryItems')
            ->when($request->search, fn ($q, $s) => $q->where(fn ($w) => $w
                ->where('name', 'like', "%{$s}%")
                ->orWhere('contact_person', 'like', "%{$s}%")
                ->orWhere('email', 'like', "%{$s}%")))
            ->when($request->status, fn ($q, $s) => $q->where('is_active', $s === 'active'))
            ->orderBy('name')->paginate(15)->withQueryString();

        return \Inertia\Inertia::render('Admin/Suppliers/Index', [
            'stats' => [
                ['Total suppliers', Supplier::count()],
                ['Active', Supplier::where('is_active', true)->count()],
                ['Inactive', Supplier::where('is_active', false)->count()],
            ],
            'suppliers' => $suppliers, 'filters' => $request->only('search', 'status'),
        ]);
    }

    public function create()
    {
        return \Inertia\Inertia::render('Admin/Suppliers/Form');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'           => ['required', 'string', 'max:255'],
            'contact_person' => ['nullable', 'string', 'max:255'],
            'email'          => ['nullable', 'email', 'max:255'],
            'phone'          => ['nullable', 'string', 'max:20'],
            'address'        => ['nullable', 'string'],
            'notes'          => ['nullable', 'string'],
            'is_active'      => ['boolean'],
        ]);

        Supplier::create($validated);

        return redirect()->route('admin.suppliers.index')
            ->with('success', 'Supplier added successfully.');
    }

    public function show(Supplier $supplier)
    {
        $supplier->load(['inventoryItems', 'purchaseOrders' => fn ($q) => $q->latest()->limit(10)]);

        return \Inertia\Inertia::render('Admin/Suppliers/Show', ['supplier' => $supplier]);
    }

   public function edit(Supplier $supplier)
    {
        return \Inertia\Inertia::render('Admin/Suppliers/Form', ['supplier' => $supplier]);
    }

    public function update(Request $request, Supplier $supplier)
    {
        $validated = $request->validate([
            'name'           => ['required', 'string', 'max:255'],
            'contact_person' => ['nullable', 'string', 'max:255'],
            'email'          => ['nullable', 'email', 'max:255'],
            'phone'          => ['nullable', 'string', 'max:20'],
            'address'        => ['nullable', 'string'],
            'notes'          => ['nullable', 'string'],
            'is_active'      => ['boolean'],
        ]);

        $supplier->update($validated);

        return redirect()->route('admin.suppliers.index')
            ->with('success', 'Supplier updated successfully.');
    }

    public function destroy(Supplier $supplier)
    {
        $supplier->delete();

        return redirect()->route('admin.suppliers.index')
            ->with('success', 'Supplier removed.');
    }
}
