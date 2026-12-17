<?php

namespace App\Http\Controllers\Clinic;

use App\Http\Controllers\Controller;
use App\Models\Client;
use App\Models\Pet;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class PetController extends Controller
{
    public function index(Client $client)
    {
        return redirect()->route('clinic.clients.show', $client);
    }

    public function create(Client $client)
    {
        return Inertia::render('Pets/Form', ['client' => $client]);
    }

    public function store(Request $request, Client $client)
    {
        $client->pets()->create($this->validated($request));

        return redirect()->route('clinic.clients.show', $client)->with('success', 'Pet added.');
    }

    public function show(Pet $pet)
    {
        return redirect()->route('clinic.clients.show', $pet->client_id);
    }

    public function edit(Pet $pet)
    {
        return Inertia::render('Pets/Form', [
            'client' => $pet->client,
            'pet'    => [...$pet->toArray(), 'date_of_birth' => $pet->date_of_birth?->format('Y-m-d')],
        ]);
    }

    public function update(Request $request, Pet $pet)
    {
        $pet->update($this->validated($request, $pet));

        return redirect()->route('clinic.clients.show', $pet->client_id)->with('success', 'Pet updated.');
    }

    public function destroy(Pet $pet)
    {
        abort_if(request()->user()->role === 'vet', 403);

        $pet->delete();

        return redirect()->route('clinic.clients.show', $pet->client_id)->with('success', 'Pet removed.');
    }

    private function validated(Request $request, ?Pet $pet = null): array
    {
        return $request->validate([
            'name'             => ['required', 'string', 'max:255'],
            'species'          => ['required', 'string', 'max:255'],
            'breed'            => ['nullable', 'string', 'max:255'],
            'gender'           => ['nullable', 'in:male,female,unknown'],
            'date_of_birth'    => ['nullable', 'date', 'before_or_equal:today'],
            'weight'           => ['nullable', 'numeric', 'min:0', 'max:999999'],
            'color'            => ['nullable', 'string', 'max:255'],
            'microchip_number' => ['nullable', 'string', 'max:255', Rule::unique('pets')->ignore($pet)],
            'allergies'        => ['nullable', 'string'],
            'notes'            => ['nullable', 'string'],
            'is_active'        => ['boolean'],
        ]);
    }
}