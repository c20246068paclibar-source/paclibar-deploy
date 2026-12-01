<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('film_assets', function (Blueprint $table) {
            $table->id();
            $table->string('equipment_tag', 30)->unique();
            $table->foreignId('equipment_category_id')
                ->constrained('equipment_categories')
                ->restrictOnDelete();
            $table->decimal('daily_rate', 10, 2);
            $table->timestamps();

            $table->index('equipment_category_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('film_assets');
    }
};
