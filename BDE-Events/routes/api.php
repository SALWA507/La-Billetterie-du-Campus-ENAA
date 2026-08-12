<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\Api\AuthApiController;
use App\Http\Controllers\Api\EventApiController;
use App\Http\Controllers\Api\ReservationApiController;
use App\Http\Controllers\Api\TicketApiController;
use App\Http\Controllers\Api\AdminApiController;

Route::post('/login', [AuthApiController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {

    Route::post('/logout', [AuthApiController::class, 'logout']);

    Route::get('/user', [AuthApiController::class, 'user']);

    Route::get('/events', [EventApiController::class, 'index']);

    Route::get('/events/{event}', [EventApiController::class, 'show']);

    Route::middleware('isAdmin')->group(function () {

        Route::post('/events', [EventApiController::class, 'store']);

        Route::put('/events/{event}', [EventApiController::class, 'update']);

        Route::delete('/events/{event}', [EventApiController::class, 'destroy']);
Route::get('/admin/dashboard', [AdminApiController::class, 'dashboard']);
    });

    Route::get(
        '/reservations',
        [ReservationApiController::class, 'index']
    );

    Route::post(
        '/events/{event}/reservations',
        [ReservationApiController::class, 'store']
    );

    Route::get(
        '/reservations/{reservation}',
        [ReservationApiController::class, 'show']
    );

    Route::delete(
        '/reservations/{reservation}',
        [ReservationApiController::class, 'destroy']
    );


    Route::get(
        '/user/tickets',
        [TicketApiController::class, 'index']
    );

    Route::get(
        '/tickets/{ticket}',
        [TicketApiController::class, 'show']
    );

});
