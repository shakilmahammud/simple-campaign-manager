<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use App\Services\ContactService;
use App\Http\Requests\StoreContactRequest;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ContactController 
{
    protected $contactService;

    public function __construct(ContactService $contactService)
    {
        $this->contactService = $contactService;
    }

    public function index(Request $request): Response
    {
        $contacts = $this->contactService->list(
            $request->input('search'),
            $request->input('per_page', 10)
        );

        return Inertia::render('Contacts/Index', [
            'contacts' => $contacts,
            'filters' => $request->only(['search']),
        ]);
    }

    public function store(StoreContactRequest $request): RedirectResponse
    {
        $this->contactService->create($request->validated());
        
        return redirect()
            ->back()
            ->with('success', 'Contact created successfully.');
    }

    public function update(StoreContactRequest $request, Contact $contact): RedirectResponse
    {
        $this->contactService->update($contact, $request->validated());
        
        return redirect()
            ->back()
            ->with('success', 'Contact updated successfully.');
    }

    public function destroy(Contact $contact): RedirectResponse
    {
        $this->contactService->delete($contact);
        
        return redirect()
            ->back()
            ->with('success', 'Contact deleted successfully.');
    }
}
