<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Ticket;
use Illuminate\Http\Request;

class TicketApiController extends Controller
{
    /**
     * Afficher les tickets de l'utilisateur connecté
     */
    public function index(Request $request)
    {
        $user = $request->user();

        $tickets = Ticket::with([
            'event',
            'reservation'
        ])
        ->where('user_id', $user->id)
        ->get();

        return response()->json([
            'tickets' => $tickets
        ]);
    }

    /**
     * Afficher un ticket
     */
    public function show(Ticket $ticket, Request $request)
    {
        // Vérifier que le ticket appartient à l'utilisateur connecté
        if ($ticket->user_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Accès interdit.'
            ], 403);
        }

        return response()->json([
            'ticket' => $ticket->load([
                'event',
                'reservation'
            ])
        ]);
    }
}
