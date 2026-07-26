<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\StudentController;
use App\Http\Controllers\ReservationController;



Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');



Route::get('/events', [StudentController::class, 'index'])
    ->name('student.events');


Route::middleware('auth')->group(function () {

    Route::get('/mes-billets', [ReservationController::class, 'myTickets'])
        ->name('tickets.index');
        Route::post('/events/{event}/reserve', [ReservationController::class, 'store'])
    ->name('reservations.store');
    Route::delete('/reservations/{reservation}', [ReservationController::class, 'destroy'])
    ->name('reservations.destroy');

});

Route::middleware('isAdmin')->group(function () {

    Route::get('/admin/dashboard', [AdminController::class, 'dashboard'])
        ->name('admin.dashboard');

    Route::get('/admin/events', [EventController::class, 'index'])
        ->name('events.index');

    Route::get('/admin/events/create', [EventController::class, 'create'])
        ->name('events.create');

    Route::post('/admin/events', [EventController::class, 'store'])
        ->name('events.store');
        Route::get('/admin/events/{event}/edit', [EventController::class, 'edit'])
    ->name('events.edit');

Route::put('/admin/events/{event}', [EventController::class, 'update'])
    ->name('events.update');

Route::delete('/admin/events/{event}', [EventController::class, 'destroy'])
    ->name('events.destroy');

});
