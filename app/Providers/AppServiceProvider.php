<?php

namespace App\Providers;

use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{

    public function register(): void
    {
        $this->app->singleton(\App\Services\Auth\AuthService::class);
        $this->app->singleton(\App\Services\Auth\RegistrationService::class);
        $this->app->singleton(\App\Services\Auth\PasswordResetService::class);
    }

    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);
    }
}
