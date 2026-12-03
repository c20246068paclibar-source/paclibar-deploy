<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::dropIfExists('equipment_checkout_requests');
    }

    public function down(): void
    {
        // The removed request workflow is not restored by rollback.
    }
};
