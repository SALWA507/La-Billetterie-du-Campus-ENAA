<?php

namespace App\Http\Controllers;

use App\Models\Event;
use Illuminate\Http\Request;

class EventController extends Controller
{

   public function index()
{
    $events = Event::withCount('reservations')->get();

    return view('admin.events.index', compact('events'));
}

    public function create()
    {
        return view('admin.events.create');
    }


    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required',
            'date' => 'required|date',
            'time' => 'required',
            'location' => 'required',
            'price' => 'required|numeric|min:0',
            'capacity' => 'required|integer|min:1',
        ]);

        Event::create($validated);

        return redirect()->route('events.index')
                         ->with('success', 'Événement créé avec succès.');
    }
    public function edit(Event $event)
{
    return view('admin.events.edit', compact('event'));
}

public function update(Request $request, Event $event)
{
    $validated = $request->validate([
        'title' => 'required|string|max:255',
        'description' => 'required',
        'date' => 'required|date',
        'time' => 'required',
        'location' => 'required',
        'price' => 'required|numeric|min:0',
        'capacity' => 'required|integer|min:1',
    ]);

    $event->update($validated);

    return redirect()->route('events.index')
        ->with('success', 'Événement modifié avec succès.');
}

public function destroy(Event $event)
{
    $event->delete();

    return redirect()->route('events.index')
        ->with('success', 'Événement supprimé avec succès.');
}
}
