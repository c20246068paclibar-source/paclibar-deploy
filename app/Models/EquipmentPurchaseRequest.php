<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EquipmentPurchaseRequest extends Model
{
    protected $fillable = ['user_id', 'film_asset_id', 'needed_by', 'preferred_payment_method', 'status'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function asset(): BelongsTo
    {
        return $this->belongsTo(FilmAsset::class, 'film_asset_id');
    }
}
