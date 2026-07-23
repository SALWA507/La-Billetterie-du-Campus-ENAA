<?php
use App\Http\Controllers\EventController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\StudentController;
use App\Http\Controllers\ReservationController;
Route::middleware('isAdmin')->group(function () {

    Route::get('/admin/dashboard', [AdminController::class, 'dashboard'])
        ->name('admin.dashboard');

    Route::get('/admin/events', [EventController::class, 'index'])
        ->name('events.index');

    Route::get('/admin/events/create', [EventController::class, 'create'])
        ->name('events.create');

    Route::post('/admin/events', [EventController::class, 'store'])
        ->name('events.store');

});
 Route::get('/events', [StudentController::class, 'index'])
    ->name('student.events');
Route::post('/events/{event}/reserve', [ReservationController::class, 'store'])
    ->name('reservations.store');
