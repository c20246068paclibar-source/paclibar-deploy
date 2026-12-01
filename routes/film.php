<?php

use App\Http\Controllers\AssetDispatchController;
use App\Http\Controllers\FilmAssetController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth'])->group(function () {
    Route::get('film-assets', [FilmAssetController::class, 'index'])->name('film-assets.index');
});

Route::middleware(['auth', 'admin'])->group(function () {
    Route::resource('film-assets', FilmAssetController::class)->except(['index', 'show']);
    Route::resource('asset-dispatches', AssetDispatchController::class)->except(['show']);
});
