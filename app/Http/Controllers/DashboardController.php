<?php

namespace App\Http\Controllers;

use App\Services\DashboardService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController 
{
    protected $dashboardService;

    public function __construct(DashboardService $dashboardService)
    {
        $this->dashboardService = $dashboardService;
    }
    
    public function index(): Response
    {
        return Inertia::render('Dashboard', [
            'stats' => $this->dashboardService->getStatistics(),
            'recentCampaigns' => $this->dashboardService->getRecentCampaigns(),
        ]);
    }
}
