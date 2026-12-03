<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('equipment_checkout_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('film_asset_id')->constrained()->cascadeOnDelete();
            $table->date('checkout_date');
            $table->date('expected_return');
            $table->string('status')->default('pending');
            $table->timestamps();

            $table->index(['status', 'checkout_date']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('equipment_checkout_requests');
    }
};
