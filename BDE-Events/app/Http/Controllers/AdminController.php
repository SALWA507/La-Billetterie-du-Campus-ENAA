<?php

namespace App\Http\Controllers;

use App\Models\Event;
use App\Models\Reservation;
use App\Models\User;

class AdminController extends Controller
{
    public function dashboard()
    {
        $eventsCount = Event::count();

        $reservationsCount = Reservation::count();

        $studentsCount = User::where('role', 'student')->count();

        return view('admin.dashboard', compact(
            'eventsCount',
            'reservationsCount',
            'studentsCount'
        ));
    }
}
