<?php

namespace App\Http\Controllers\Clinic;

use App\Http\Controllers\Controller;
use App\Models\Client;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class ClientController extends Controller
{
    public function index(Request $request)
    {
        $clients = Client::withCount('pets')
            ->when($request->search, fn ($q, $s) => $q->where(fn ($w) => $w
                ->where('first_name', 'like', "%{$s}%")
                ->orWhere('last_name', 'like', "%{$s}%")
                ->orWhere('phone', 'like', "%{$s}%")
                ->orWhereHas('pets', fn ($p) => $p->where('name', 'like', "%{$s}%"))))
            ->orderBy('first_name')
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Clients/Index', [
            'clients' => $clients,
            'filters' => $request->only('search'),
        ]);
    }

    public function create()
    {
        return Inertia::render('Clients/Form');
    }

    public function store(Request $request)
    {
        $client = Client::create($this->validated($request));

        return redirect()->route('clinic.clients.show', $client)->with('success', 'Client added.');
    }

    public function show(Client $client)
    {
        return Inertia::render('Clients/Show', [
            'client' => $client->load('pets'),
        ]);
    }

    public function edit(Client $client)
    {
        return Inertia::render('Clients/Form', ['client' => $client]);
    }

    public function update(Request $request, Client $client)
    {
        $client->update($this->validated($request, $client));

        return redirect()->route('clinic.clients.show', $client)->with('success', 'Client updated.');
    }

    public function destroy(Client $client)
    {
        abort_if(request()->user()->role === 'vet', 403);
        $client->pets()->delete();
        $client->delete();

        return redirect()->route('clinic.clients.index')->with('success', 'Client removed.');
    }

    private function validated(Request $request, ?Client $client = null): array
    {
        return $request->validate([
            'first_name' => ['required', 'string', 'max:255'],
            'last_name'  => ['required', 'string', 'max:255'],
            'email'      => ['nullable', 'email', 'max:255', Rule::unique('clients')->ignore($client)],
            'phone'      => ['nullable', 'string', 'max:20'],
            'address'    => ['nullable', 'string'],
            'city'       => ['nullable', 'string', 'max:255'],
            'notes'      => ['nullable', 'string'],
        ]);
    }
}