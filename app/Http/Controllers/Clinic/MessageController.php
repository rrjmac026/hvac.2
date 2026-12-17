<?php

namespace App\Http\Controllers\Clinic;

use App\Http\Controllers\Controller;
use App\Models\Client;
use App\Models\Message;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MessageController extends Controller
{
    public function index(Request $request)
    {
        $clients = Client::query()
            ->when($request->search, fn ($q, $s) => $q->where(fn ($w) => $w
                ->where('first_name', 'like', "%{$s}%")
                ->orWhere('last_name', 'like', "%{$s}%")))
            ->withMax('messages', 'created_at')
            ->withCount(['messages as unread_count' => fn ($q) => $q
                ->where('sender_type', Message::SENDER_TYPE_CLIENT)
                ->where('is_read', false)])
            ->orderByDesc('messages_max_created_at')
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Messages/Index', [
            'clients' => $clients,
            'filters' => $request->only('search'),
        ]);
    }

    public function show(Client $client)
    {
        $client->messages()
            ->where('sender_type', Message::SENDER_TYPE_CLIENT)
            ->where('is_read', false)
            ->update(['is_read' => true, 'read_at' => now()]);

        return Inertia::render('Messages/Show', [
            'client'   => $client,
            'messages' => $client->messages()->latest('id')->limit(100)->get()->reverse()->values(),
        ]);
    }

    public function send(Request $request, Client $client)
    {
        $data = $request->validate(['body' => ['required', 'string', 'max:2000']]);

        $client->messages()->create($data + [
            'sender_type' => Message::SENDER_TYPE_USER,
            'sender_id'   => $request->user()->id,
        ]);

        return back();
    }
}