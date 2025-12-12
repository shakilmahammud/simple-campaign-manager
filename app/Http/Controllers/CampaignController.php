<?php

namespace App\Http\Controllers;

use App\Models\Campaign;
use App\Models\Contact;
use App\Services\CampaignService;
use App\Http\Requests\StoreCampaignRequest;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class CampaignController 
{

    protected $campaignService;

    public function __construct(CampaignService $campaignService)
    {
        $this->campaignService = $campaignService;
    }

    public function index(): Response
    {
        $campaigns = $this->campaignService->list();
        
        return Inertia::render('Campaigns/Index', [
            'campaigns' => $campaigns,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Campaigns/Create', [
            'contacts' => Contact::all(),
        ]);
    }

    public function store(StoreCampaignRequest $request): RedirectResponse
    {
        $campaign = $this->campaignService->create(
            $request->only(['subject', 'body']),
            $request->input('contact_ids', [])
        );

        $this->campaignService->send($campaign);

        return redirect()
            ->route('campaigns.index')
            ->with('success', 'Campaign created and queued for sending.');
    }

    public function show(Campaign $campaign): Response
    {
        $campaign->load(['deliveries.contact']);
        
        return Inertia::render('Campaigns/Show', [
            'campaign' => $campaign,
        ]);
    }
}
