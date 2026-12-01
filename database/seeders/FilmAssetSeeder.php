<?php

namespace Database\Seeders;

use App\Models\EquipmentCategory;
use App\Models\FilmAsset;
use Illuminate\Database\Seeder;

class FilmAssetSeeder extends Seeder
{
    public function run(): void
    {
        $assets = [
            ['CAM-001', 'Camera', 8500],
            ['CAM-002', 'Camera', 7200],
            ['LGT-001', 'Lighting', 2500],
            ['LGT-002', 'Lighting', 3100],
            ['AUD-001', 'Audio', 1800],
            ['GRP-001', 'Grip', 1500],
            ['DRN-001', 'Drone', 6000],
        ];

        foreach ($assets as [$tag, $category, $rate]) {
            $cat = EquipmentCategory::firstOrCreate(['name' => $category]);

            FilmAsset::updateOrCreate(
                ['equipment_tag' => $tag],
                ['equipment_category_id' => $cat->id, 'daily_rate' => $rate]
            );
        }
    }
}
