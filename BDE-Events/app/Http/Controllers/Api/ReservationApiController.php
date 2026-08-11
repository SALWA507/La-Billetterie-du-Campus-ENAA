<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\Reservation;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ReservationApiController extends Controller
{
    public function index()
    {
        $reservations = Reservation::with(['user', 'event'])->get();

        return response()->json([
            'reservations' => $reservations
        ]);
    }

    public function store(Request $request, Event $event)
    {
        $user = $request->user();

        // Vérifier si l'étudiant a déjà réservé
        $existingReservation = Reservation::where('user_id', $user->id)
            ->where('event_id', $event->id)
            ->first();

        if ($existingReservation) {
            return response()->json([
                'message' => 'Vous avez déjà réservé cet événement.'
            ], 409);
        }

        // Vérifier la capacité
        $reservationsCount = $event->reservations()->count();

        if ($reservationsCount >= $event->capacity) {
            return response()->json([
                'message' => 'Cet événement est complet.'
            ], 422);
        }

        $reservation = Reservation::create([
            'user_id' => $user->id,
            'event_id' => $event->id,
            'reservation_number' => 'BDE-' . date('Y') . '-' . strtoupper(Str::random(6)),
        ]);

        return response()->json([
            'message' => 'Réservation créée avec succès.',
            'reservation' => $reservation->load(['user', 'event'])
        ], 201);
    }

    public function show(Reservation $reservation)
    {
        return response()->json([
            'reservation' => $reservation->load(['user', 'event'])
        ]);
    }

    public function destroy(Reservation $reservation)
    {
        $reservation->delete();

        return response()->json([
            'message' => 'Réservation supprimée avec succès.'
        ]);
    }
}
