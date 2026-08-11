<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthApiController;
use App\Http\Controllers\Api\EventApiController;

Route::post('/login', [AuthApiController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {

    // Auth
    Route::post('/logout', [AuthApiController::class, 'logout']);
    Route::get('/user', [AuthApiController::class, 'user']);

    // Events accessibles aux utilisateurs connectés
    Route::get('/events', [EventApiController::class, 'index']);
    Route::get('/events/{event}', [EventApiController::class, 'show']);

    // Events réservés à l'admin
    Route::middleware('isAdmin')->group(function () {

        Route::post('/events', [EventApiController::class, 'store']);
        Route::put('/events/{event}', [EventApiController::class, 'update']);
        Route::delete('/events/{event}', [EventApiController::class, 'destroy']);

    });
});
