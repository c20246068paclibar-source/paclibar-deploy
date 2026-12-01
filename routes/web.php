<?php

use App\Http\Controllers\DashboardController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', fn () => Inertia::render('welcome'))->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', DashboardController::class)->middleware('admin')->name('dashboard');
});

require __DIR__.'/film.php';
require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
