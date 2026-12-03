<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class FilmAsset extends Model
{
    protected $fillable = ['equipment_tag', 'equipment_category_id', 'daily_rate'];

    protected function casts(): array
    {
        return [
            'daily_rate' => 'decimal:2',
        ];
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(EquipmentCategory::class, 'equipment_category_id');
    }

    public function dispatches(): HasMany
    {
        return $this->hasMany(AssetDispatch::class);
    }

    public function purchaseRequests(): HasMany
    {
        return $this->hasMany(EquipmentPurchaseRequest::class, 'film_asset_id');
    }

}
