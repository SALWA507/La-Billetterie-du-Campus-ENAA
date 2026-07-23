<?php

namespace App\Http\Controllers;

use App\Models\Event;

class StudentController extends Controller
{
    public function index()
    {
        $events = Event::all();

        return view('student.index', compact('events'));
    }
}
