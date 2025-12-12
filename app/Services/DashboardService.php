<?php

namespace App\Services;

use App\Models\Campaign;
use App\Models\Contact;
use App\Models\CampaignDelivery;
use Illuminate\Support\Facades\DB;

class DashboardService
{

    public function getStatistics(): array
    {
        return [
            'totalContacts' => $this->getTotalContacts(),
            'totalCampaigns' => $this->getTotalCampaigns(),
            'totalEmailsSent' => $this->getTotalEmailsSent(),
            'deliveryRate' => $this->getDeliveryRate(),
        ];
    }
    protected function getTotalContacts(): int
    {
        return Contact::count();
    }

    protected function getTotalCampaigns(): int
    {
        return Campaign::count();
    }

    protected function getTotalEmailsSent(): int
    {
        return CampaignDelivery::count();
    }

    protected function getDeliveryRate(): float
    {
        $totalEmailsSent = $this->getTotalEmailsSent();
        
        if ($totalEmailsSent === 0) {
            return 0.0;
        }

        $successfulDeliveries = CampaignDelivery::where('status', 'sent')->count();
        
        return round(($successfulDeliveries / $totalEmailsSent) * 100, 1);
    }

    public function getRecentCampaigns(int $limit = 5)
    {
        return Campaign::with('deliveries')
            ->latest()
            ->take($limit)
            ->get()
            ->map(function ($campaign) {
                return $this->formatCampaignData($campaign);
            });
    }

    protected function formatCampaignData(Campaign $campaign): array
    {
        $totalDeliveries = $campaign->deliveries->count();
        $sentDeliveries = $campaign->deliveries->where('status', 'sent')->count();

        return [
            'id' => $campaign->id,
            'subject' => $campaign->subject,
            'recipients_count' => $totalDeliveries,
            'sent_count' => $sentDeliveries,
            'created_at' => $campaign->created_at->format('M d, Y'),
            'created_at_human' => $campaign->created_at->diffForHumans(),
        ];
    }
    
    public function getCampaignStats(int $days = 7)
    {
        return Campaign::selectRaw('DATE(created_at) as date, COUNT(*) as count')
            ->where('created_at', '>=', now()->subDays($days))
            ->groupBy('date')
            ->orderBy('date')
            ->get();
    }
}
