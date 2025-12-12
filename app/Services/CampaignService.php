<?php

namespace App\Services;

use App\Models\Campaign;
use App\Models\CampaignDelivery;
use App\Jobs\SendCampaignEmail;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;

class CampaignService
{
    public function list(int $perPage = 10): LengthAwarePaginator
    {
        return Campaign::withCount(['deliveries as total_recipients', 'deliveries as sent_count' => function ($query) {
            $query->where('status', 'sent');
        }])
        ->latest()
        ->paginate($perPage);
    }

    public function create(array $data, array $contactIds): Campaign
    {
        return DB::transaction(function () use ($data, $contactIds) {
            $campaign = Campaign::create([
                'subject' => $data['subject'],
                'body' => $data['body'],
                'status' => 'draft',
            ]);

            $deliveries = [];
            foreach ($contactIds as $contactId) {
                $deliveries[] = [
                    'campaign_id' => $campaign->id,
                    'contact_id' => $contactId,
                    'status' => 'pending',
                    'created_at' => now(),
                    'updated_at' => now(),
                ];
            }

            CampaignDelivery::insert($deliveries);

            return $campaign;
        });
    }

    public function send(Campaign $campaign): void
    {
        $campaign->update(['status' => 'sending']);

        $deliveries = $campaign->deliveries()->where('status', 'pending')->get();

        foreach ($deliveries as $delivery) {
            SendCampaignEmail::dispatch($delivery);
        }
    }
}
