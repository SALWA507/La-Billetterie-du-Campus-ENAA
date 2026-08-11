<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use Illuminate\Http\Request;

class EventApiController extends Controller
{

    public function index()
    {
        $events = Event::withCount('reservations')->get();

        return response()->json([
            'events' => $events
        ]);
    }


    public function show(Event $event)
    {
        $event->loadCount('reservations');

        return response()->json([
            'event' => $event
        ]);
    }


    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'date' => 'required|date',
            'time' => 'required',
            'location' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'capacity' => 'required|integer|min:1',
        ]);

        $event = Event::create($validated);

        return response()->json([
            'message' => 'event cree avec succsse',
            'event' => $event
        ], 201);
    }


    public function update(Request $request, Event $event)
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'sometimes|required|string',
            'date' => 'sometimes|required|date',
            'time' => 'sometimes|required',
            'location' => 'sometimes|required|string|max:255',
            'price' => 'sometimes|required|numeric|min:0',
            'capacity' => 'sometimes|required|integer|min:1',
        ]);

        $event->update($validated);

        return response()->json([
            'message' => 'event est modifies',
            'event' => $event
        ]);
    }

    public function destroy(Event $event)
    {
        $event->delete();

        return response()->json([
            'message' => 'events est supprimer'
        ]);
    }
}
