<?php

use App\Http\Controllers\AssetDispatchController;
use App\Http\Controllers\CustomerDashboardController;
use App\Http\Controllers\EquipmentPurchaseRequestController;
use App\Http\Controllers\FilmAssetController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth'])->group(function () {
    Route::get('customer-dashboard', CustomerDashboardController::class)->name('customer-dashboard');
    Route::get('film-assets', [FilmAssetController::class, 'index'])->name('film-assets.index');
    Route::get('purchase-requests/create/{filmAsset}', [EquipmentPurchaseRequestController::class, 'create'])
        ->name('purchase-requests.create');
    Route::post('purchase-requests', [EquipmentPurchaseRequestController::class, 'store'])->name('purchase-requests.store');
});

Route::middleware(['auth', 'admin'])->group(function () {
    Route::get('purchase-requests', [EquipmentPurchaseRequestController::class, 'index'])->name('purchase-requests.index');
    Route::patch('purchase-requests/{equipmentPurchaseRequest}/accept', [EquipmentPurchaseRequestController::class, 'accept'])
        ->name('purchase-requests.accept');
    Route::resource('film-assets', FilmAssetController::class)->except(['index', 'show']);
    Route::resource('asset-dispatches', AssetDispatchController::class)->except(['show']);
});
