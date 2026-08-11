<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\Reservation;
use App\Models\Ticket;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ReservationApiController extends Controller
{
    /**
     * Afficher toutes les réservations
     */
    public function index()
    {
        $reservations = Reservation::with([
            'user',
            'event',
            'ticket'
        ])->get();

        return response()->json([
            'reservations' => $reservations
        ]);
    }

    /**
     * Créer une réservation
     */
    public function store(Request $request, Event $event)
    {
        $user = $request->user();

        // Vérifier que l'utilisateur est connecté
        if (!$user) {
            return response()->json([
                'message' => 'Utilisateur non authentifié.'
            ], 401);
        }

        // Vérifier si l'étudiant a déjà réservé
        $existingReservation = Reservation::where('user_id', $user->id)
            ->where('event_id', $event->id)
            ->first();

        if ($existingReservation) {
            return response()->json([
                'message' => 'Vous avez déjà réservé cet événement.'
            ], 409);
        }

        // Vérifier la capacité de l'événement
        $reservationsCount = $event->reservations()->count();

        if ($reservationsCount >= $event->capacity) {
            return response()->json([
                'message' => 'Cet événement est complet.'
            ], 400);
        }

        // Générer un code unique
        $code = 'BDE-' . date('Y') . '-' . strtoupper(Str::random(6));

        // Créer la réservation
        $reservation = Reservation::create([
            'user_id' => $user->id,
            'event_id' => $event->id,
            'reservation_number' => $code,
        ]);

        // Créer automatiquement le ticket
        $ticket = Ticket::create([
            'user_id' => $user->id,
            'event_id' => $event->id,
            'reservation_id' => $reservation->id,
            'ticket_code' => $code,
        ]);

        return response()->json([
            'message' => 'Réservation créée avec succès.',

            'reservation' => $reservation->load([
                'user',
                'event'
            ]),

            'ticket' => $ticket->load([
                'user',
                'event',
                'reservation'
            ])
        ], 201);
    }

    /**
     * Afficher une réservation
     */
    public function show(Reservation $reservation)
    {
        return response()->json([
            'reservation' => $reservation->load([
                'user',
                'event',
                'ticket'
            ])
        ]);
    }

    /**
     * Supprimer une réservation
     */
    public function destroy(Reservation $reservation)
    {
        $reservation->delete();

        return response()->json([
            'message' => 'Réservation supprimée avec succès.'
        ]);
    }
}
