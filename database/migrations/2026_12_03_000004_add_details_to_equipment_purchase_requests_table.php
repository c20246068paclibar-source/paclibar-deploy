<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('equipment_purchase_requests', function (Blueprint $table) {
            $table->date('needed_by')->nullable();
            $table->string('preferred_payment_method')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('equipment_purchase_requests', function (Blueprint $table) {
            $table->dropColumn(['needed_by', 'preferred_payment_method']);
        });
    }
};
