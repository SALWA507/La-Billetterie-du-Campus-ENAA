<?php

namespace App\Http\Controllers;

use App\Models\Event;
use App\Models\Reservation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

class ReservationController extends Controller
{
    public function store(Event $event)
    {
        $user = Auth::user();

        if (!$user) {
            return redirect('/login')->with('error', 'Veuillez vous connecter.');
        }

        $exists = Reservation::where('user_id', $user->id)
            ->where('event_id', $event->id)
            ->exists();

        if ($exists) {
            return back()->with('error', 'Vous êtes déjà inscrit à cet événement.');
        }

        if ($event->reservations()->count() >= $event->capacity) {
            return back()->with('error', 'Événement complet.');
        }

        Reservation::create([
            'user_id' => $user->id,
            'event_id' => $event->id,
            'reservation_number' => 'BDE-2026-' . strtoupper(Str::random(5)),
        ]);

        return back()->with('success', 'Réservation effectuée avec succès.');
    }
   public function myTickets()
{
    $reservations = \App\Models\Reservation::with('event')
        ->where('user_id', Auth::id())
        ->get();

    return view('student.tickets', compact('reservations'));
}
public function destroy(Reservation $reservation)
{
    if ($reservation->user_id != Auth::id()) {
        abort(403);
    }

    $reservation->delete();

    return redirect()->route('tickets.index')
        ->with('success', 'Réservation annulée avec succès.');
}
}
