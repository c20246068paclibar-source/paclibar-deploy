<?php

namespace App\Services;

use App\Models\AssetDispatch;
use App\Models\EquipmentCategory;
use App\Models\EquipmentPurchaseRequest;
use App\Models\FilmAsset;
use Illuminate\Database\Eloquent\Builder;

class DashboardService
{
    public function getData(): array
    {
        $today = now()->toDateString();
        $dispatchStats = AssetDispatch::query()
            ->selectRaw('COUNT(*) as dispatches')
            ->selectRaw('COALESCE(SUM(total_rental_fee), 0) as revenue')
            ->selectRaw(
                'COALESCE(SUM(CASE WHEN checkout_date <= ? AND expected_return >= ? THEN 1 ELSE 0 END), 0) as out_now',
                [$today, $today]
            )
            ->firstOrFail()
            ->getAttributes();

        return [
            'stats' => [
                'assets' => FilmAsset::count(),
                'dispatches' => (int) $dispatchStats['dispatches'],
                'out_now' => (int) $dispatchStats['out_now'],
                'revenue' => (float) $dispatchStats['revenue'],
            ],
            'outNow' => $this->dispatchQuery()
                ->where('checkout_date', '<=', $today)
                ->where('expected_return', '>=', $today)
                ->orderBy('expected_return')
                ->limit(5)
                ->get(),
            'recent' => $this->dispatchQuery()
                ->latest('id')
                ->limit(5)
                ->get(),
            'purchaseRequests' => EquipmentPurchaseRequest::query()
                ->where('status', 'pending')
                ->with([
                    'user:id,name,email',
                    'asset:id,equipment_category_id,equipment_tag',
                    'asset.category:id,name',
                ])
                ->latest()
                ->limit(5)
                ->get(),
            'categories' => EquipmentCategory::query()
                ->select(['id', 'name'])
                ->withCount('assets')
                ->orderBy('name')
                ->get(),
        ];
    }

    private function dispatchQuery(): Builder
    {
        return AssetDispatch::query()
            ->select([
                'id',
                'film_asset_id',
                'production_id',
                'technician_id',
                'checkout_date',
                'expected_return',
                'total_rental_fee',
            ])
            ->with([
                'asset:id,equipment_category_id,equipment_tag',
                'asset.category:id,name',
                'production:id,title',
                'technician:id,name',
            ]);
    }
}
