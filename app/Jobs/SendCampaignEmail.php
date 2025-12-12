<?php

namespace App\Jobs;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

use App\Models\CampaignDelivery;
use App\Mail\CampaignEmail;
use Illuminate\Support\Facades\Mail;

class SendCampaignEmail implements ShouldQueue
{
    use Queueable;

    public $delivery;

    public function __construct(CampaignDelivery $delivery)
    {
        $this->delivery = $delivery;
    }

    public function handle(): void
    {
        try {
            Mail::to($this->delivery->contact->email)->send(new CampaignEmail($this->delivery->campaign));

            $this->delivery->update([
                'status' => 'sent',
                'sent_at' => now(),
            ]);
        } catch (\Exception $e) {
            $this->delivery->update(['status' => 'failed']);
            throw $e;
        }
    }
}
