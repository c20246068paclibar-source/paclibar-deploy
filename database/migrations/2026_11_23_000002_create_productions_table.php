<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('productions', function (Blueprint $table) {
            $table->id();
            $table->string('title', 150)->unique();
            $table->string('director_name', 100);
            $table->timestamps();

            $table->index('director_name');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('productions');
    }
};
