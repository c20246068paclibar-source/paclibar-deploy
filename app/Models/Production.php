<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Production extends Model
{
    protected $fillable = ['title', 'director_name'];

    public function dispatches(): HasMany
    {
        return $this->hasMany(AssetDispatch::class);
    }
}
