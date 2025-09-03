<?php

use App\Http\Controllers\MeetingController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth:sanctum'])->group(function () {
    Route::post('/meetings', [MeetingController::class, 'create']);
    Route::post('/meetings/{meeting}/join', [MeetingController::class, 'join']);
    Route::post('/meetings/{meeting}/leave', [MeetingController::class, 'leave']);
    Route::post('/meetings/{meeting}/screen-share/start', [MeetingController::class, 'startScreenShare']);
    Route::post('/meetings/{meeting}/screen-share/stop', [MeetingController::class, 'stopScreenShare']);
    Route::get('/meetings', [MeetingController::class, 'list']);
});