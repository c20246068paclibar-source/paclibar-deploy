<?php

namespace App\Http\Controllers;

use App\Models\EquipmentCategory;
use App\Models\FilmAsset;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CustomerDashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        return Inertia::render('customer-dashboard', [
            'flash' => ['success' => session('success')],
            'stats' => [
                'assets' => FilmAsset::count(),
                'categories' => EquipmentCategory::count(),
            ],
            'purchaseRequests' => $request->user()->equipmentPurchaseRequests()
                ->with(['asset:id,equipment_tag,equipment_category_id', 'asset.category:id,name'])
                ->latest()
                ->paginate(5)
                ->withQueryString(),
            'assets' => FilmAsset::query()
                ->select(['id', 'equipment_tag', 'equipment_category_id', 'daily_rate'])
                ->with('category:id,name')
                ->latest()
                ->limit(6)
                ->get(),
        ]);
    }
}
