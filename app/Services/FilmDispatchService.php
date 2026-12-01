<?php

namespace App\Services;

use App\Models\AssetDispatch;
use App\Models\EquipmentCategory;
use App\Models\FilmAsset;
use App\Models\Production;
use App\Models\Technician;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class FilmDispatchService
{
    /* ------------------------- Film assets ------------------------- */

    public function createAsset(array $data): FilmAsset
    {
        return DB::transaction(function () use ($data) {
            $category = EquipmentCategory::firstOrCreate([
                'name' => $this->sanitizeText($data['category_name']),
            ]);

            return FilmAsset::create([
                'equipment_tag' => $this->normalizeTag($data['equipment_tag']),
                'equipment_category_id' => $category->id,
                'daily_rate' => round((float) $data['daily_rate'], 2),
            ]);
        });
    }

    public function updateAsset(FilmAsset $asset, array $data): FilmAsset
    {
        return DB::transaction(function () use ($asset, $data) {
            $category = EquipmentCategory::firstOrCreate([
                'name' => $this->sanitizeText($data['category_name']),
            ]);

            $asset->update([
                'equipment_tag' => $this->normalizeTag($data['equipment_tag']),
                'equipment_category_id' => $category->id,
                'daily_rate' => round((float) $data['daily_rate'], 2),
            ]);

            return $asset->refresh();
        });
    }

    public function deleteAsset(FilmAsset $asset): void
    {
        DB::transaction(fn () => $asset->delete());
    }

    /* ------------------------ Asset dispatches ------------------------ */

    public function createDispatch(array $data): AssetDispatch
    {
        return DB::transaction(fn () => AssetDispatch::create($this->buildPayload($data)));
    }

    public function updateDispatch(AssetDispatch $dispatch, array $data): AssetDispatch
    {
        return DB::transaction(function () use ($dispatch, $data) {
            $dispatch->update($this->buildPayload($data, $dispatch->id));

            return $dispatch->refresh();
        });
    }

    public function deleteDispatch(AssetDispatch $dispatch): void
    {
        DB::transaction(fn () => $dispatch->delete());
    }

    /* ------------------- Sanitization & calculations ------------------- */

    // " cam 001 " => "CAM001" (business rule: tags are always upper-case)
    public function normalizeTag(string $raw): string
    {
        return strtoupper(preg_replace('/\s+/', '', strip_tags($raw)));
    }

    // " arri alexa " => "arri alexa" (tags stripped, spaces collapsed)
    public function sanitizeText(?string $raw): ?string
    {
        if ($raw === null) {
            return null;
        }

        $text = trim(preg_replace('/\s+/', ' ', strip_tags($raw)));

        return $text === '' ? null : $text;
    }

    // Business rule: days between checkout and expected return (minimum 1 day).
    public function calculateRentalDays(Carbon $checkout, Carbon $return): int
    {
        return max(1, (int) $checkout->copy()->startOfDay()->diffInDays($return->copy()->startOfDay()));
    }

    // Business rule: total_rental_fee = daily_rate * rental_days.
    public function calculateTotalFee(float|string $dailyRate, int $rentalDays): float
    {
        return round((float) $dailyRate * $rentalDays, 2);
    }

    /* ------------------------ Constraint checks ------------------------ */

    private function buildPayload(array $data, ?int $ignoreId = null): array
    {
        $asset = FilmAsset::findOrFail($data['film_asset_id']);
        $checkout = Carbon::parse($data['checkout_date'])->startOfDay();
        $return = Carbon::parse($data['expected_return'])->startOfDay();

        if ($return->lt($checkout)) {
            throw ValidationException::withMessages([
                'expected_return' => 'The expected return cannot be before the checkout date.',
            ]);
        }

        $this->assertAssetAvailable($asset, $checkout, $return, $ignoreId);

        $production = Production::updateOrCreate(
            ['title' => $this->sanitizeText($data['production_title'])],
            ['director_name' => $this->sanitizeText($data['director_name'])]
        );

        $technicianName = $this->sanitizeText($data['technician_assigned'] ?? null);
        $technician = $technicianName ? Technician::firstOrCreate(['name' => $technicianName]) : null;

        $days = $this->calculateRentalDays($checkout, $return);

        return [
            'film_asset_id' => $asset->id,
            'production_id' => $production->id,
            'technician_id' => $technician?->id,
            'checkout_date' => $checkout->toDateString(),
            'expected_return' => $return->toDateString(),
            'rental_days' => $days,
            'total_rental_fee' => $this->calculateTotalFee($asset->daily_rate, $days),
        ];
    }

    // An asset cannot be double-booked for overlapping dates.
    private function assertAssetAvailable(FilmAsset $asset, Carbon $checkout, Carbon $return, ?int $ignoreId): void
    {
        $overlaps = AssetDispatch::where('film_asset_id', $asset->id)
            ->when($ignoreId, fn ($query) => $query->where('id', '!=', $ignoreId))
            ->whereDate('checkout_date', '<=', $return->toDateString())
            ->whereDate('expected_return', '>=', $checkout->toDateString())
            ->exists();

        if ($overlaps) {
            throw ValidationException::withMessages([
                'checkout_date' => "{$asset->equipment_tag} is already dispatched during these dates.",
            ]);
        }
    }
}
