<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthApiController;



Route::post('/login', [AuthApiController::class, 'login']);


Route::middleware('auth:sanctum')->group(function () {

    Route::post('/logout', [AuthApiController::class, 'logout']);

    Route::get('/user', [AuthApiController::class, 'user']);

});



Route::middleware(['auth:sanctum', 'isAdmin'])->group(function () {

    Route::get('/admin/test', function () {
        return response()->json([
            'message' => 'Bienvenue Admin',
        ]);
    });

});
