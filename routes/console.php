<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use App\Models\User;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('user:promote-admin {email}', function () {
    $user = User::where('email', $this->argument('email'))->first();

    if (! $user) {
        $this->error('No user found with that email address.');

        return 1;
    }

    $user->forceFill(['role' => 'admin'])->save();
    $this->info("{$user->email} is now an admin.");

    return 0;
})->purpose('Promote an existing user to admin');
