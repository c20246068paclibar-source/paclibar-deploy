<?php

namespace App\Http\Controllers;

use App\Models\AssetDispatch;
use App\Models\EquipmentCategory;
use App\Models\FilmAsset;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        //trasnfer busines logic in service class
        $today = now()->toDateString();

        $outNow = AssetDispatch::whereDate('checkout_date', '<=', $today)
            ->whereDate('expected_return', '>=', $today);

            //need further refactor
        return Inertia::render('dashboard', [
            'stats' => [
                'assets' => FilmAsset::count(),
                'dispatches' => AssetDispatch::count(),
                'out_now' => (clone $outNow)->count(),
                'revenue' => (float) AssetDispatch::sum('total_rental_fee'),
            ],
            'outNow' => (clone $outNow)
                ->with(['asset.category', 'production', 'technician'])
                ->orderBy('expected_return')
                ->limit(5)
                ->get(),
            'recent' => AssetDispatch::with(['asset.category', 'production', 'technician']) // need further optimization
                ->latest('id')
                ->limit(5)
                ->get(),
            'categories' => EquipmentCategory::withCount('assets')->orderBy('name')->get(), // need further optimization
        ]);
    }
}