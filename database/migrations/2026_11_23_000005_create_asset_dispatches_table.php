<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('asset_dispatches', function (Blueprint $table) {
            $table->id();
            $table->foreignId('film_asset_id')->constrained('film_assets')->cascadeOnDelete();
            $table->foreignId('production_id')->constrained('productions')->cascadeOnDelete();
            $table->foreignId('technician_id')->nullable()->constrained('technicians')->nullOnDelete();
            $table->date('checkout_date');
            $table->date('expected_return');
            $table->unsignedInteger('rental_days');
            $table->decimal('total_rental_fee', 12, 2);
            $table->timestamps();

            $table->index('checkout_date');
            $table->index(['film_asset_id', 'checkout_date']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('asset_dispatches');
    }
};
