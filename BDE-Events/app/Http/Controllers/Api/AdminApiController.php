<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\Reservation;
use App\Models\User;
use Illuminate\Http\Request;

class AdminApiController extends Controller
{
    /**
     * Dashboard statistiques
     */
    public function dashboard(Request $request)
    {
        // Vérifier que l'utilisateur connecté est admin
        if ($request->user()->role !== 'admin') {
            return response()->json([
                'message' => 'Accès interdit.'
            ], 403);
        }

        $eventsCount = Event::count();

        $reservationsCount = Reservation::count();

        $studentsCount = User::where('role', 'student')->count();

        return response()->json([
            'eventsCount' => $eventsCount,
            'reservationsCount' => $reservationsCount,
            'studentsCount' => $studentsCount,
        ]);
    }
}
