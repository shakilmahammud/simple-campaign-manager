import { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Send, ArrowLeft, UserPlus, X } from 'lucide-react';

export default function Create({ contacts }) {
    const { toast } = useToast();
    const [formData, setFormData] = useState({
        subject: '',
        body: '',
        contact_ids: [],
    });
    const [errors, setErrors] = useState({});
    const [searchTerm, setSearchTerm] = useState('');
    
    // Quick-add contact modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newContact, setNewContact] = useState({ name: '', email: '' });
    const [modalErrors, setModalErrors] = useState({});
    const [isCreating, setIsCreating] = useState(false);
    const [contactsList, setContactsList] = useState(contacts);

    const filteredContacts = contactsList.filter(contact =>
        contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSelectAll = (checked) => {
        if (checked) {
            setFormData({ ...formData, contact_ids: filteredContacts.map(c => c.id) });
        } else {
            setFormData({ ...formData, contact_ids: [] });
        }
    };

    const handleSelectContact = (id, checked) => {
        if (checked) {
            setFormData({ ...formData, contact_ids: [...formData.contact_ids, id] });
        } else {
            setFormData({ ...formData, contact_ids: formData.contact_ids.filter(cId => cId !== id) });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        router.post(route('campaigns.store'), formData, {
            onError: (errors) => {
                setErrors(errors);
            },
        });
    };

    const handleOpenModal = () => {
        setIsModalOpen(true);
        setNewContact({ name: '', email: '' });
        setModalErrors({});
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setNewContact({ name: '', email: '' });
        setModalErrors({});
    };

    const handleCreateContact = (e) => {
        e.preventDefault();
        setIsCreating(true);
        setModalErrors({});

        router.post(route('contacts.store'), newContact, {
            preserveScroll: true,
            onSuccess: () => {
                router.reload({
                    only: ['contacts'],
                    preserveScroll: true,
                    onSuccess: (page) => {
                        const updatedContacts = page.props.contacts;
                        setContactsList(updatedContacts);
                        
                        const newContactItem = updatedContacts.find(c => c.email === newContact.email);
                        if (newContactItem && !formData.contact_ids.includes(newContactItem.id)) {
                            setFormData({ ...formData, contact_ids: [...formData.contact_ids, newContactItem.id] });
                        }
                        
                        // Show success toast
                        toast({
                            title: "Contact Created!",
                            description: `${newContact.name} (${newContact.email}) has been added to your recipients.`,
                        });
                        
                        handleCloseModal();
                        setIsCreating(false);
                    },
                });
            },
            onError: (errors) => {
                setModalErrors(errors);
                setIsCreating(false);
            },
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Create Campaign
                </h2>
            }
        >
            <Head title="Create Campaign" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="mb-4">
                        <Button variant="outline" onClick={() => router.get(route('campaigns.index'))}>
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Campaigns
                        </Button>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="grid gap-6 lg:grid-cols-2">
                            {/* Campaign Details */}
                            <Card>
                                <CardHeader>
                                    <CardTitle>Campaign Details</CardTitle>
                                    <CardDescription>Enter the subject and body of your email campaign</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <Label htmlFor="subject">Subject</Label>
                                        <Input
                                            id="subject"
                                            value={formData.subject}
                                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                            placeholder="Enter email subject"
                                        />
                                        {errors.subject && <p className="text-sm text-red-500 mt-1">{errors.subject}</p>}
                                    </div>
                                    <div>
                                        <Label htmlFor="body">Body</Label>
                                        <Textarea
                                            id="body"
                                            value={formData.body}
                                            onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                                            placeholder="Enter email body"
                                            rows={10}
                                        />
                                        {errors.body && <p className="text-sm text-red-500 mt-1">{errors.body}</p>}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Recipients */}
                            <Card>
                                <CardHeader>
                                    <CardTitle>Select Recipients</CardTitle>
                                    <CardDescription>
                                        Choose contacts to receive this campaign ({formData.contact_ids.length} selected)
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        <div className="flex gap-2">
                                            <Input
                                                type="text"
                                                placeholder="Search contacts..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                className="flex-1"
                                            />
                                            <Button type="button" onClick={handleOpenModal}>
                                                <UserPlus className="mr-2 h-4 w-4" />
                                                Add Contact
                                            </Button>
                                        </div>

                                        {/* Selected Contacts Display */}
                                        {formData.contact_ids.length > 0 && (
                                            <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                                                <div className="mb-2 text-sm font-medium text-blue-900">
                                                    Selected Recipients ({formData.contact_ids.length})
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    {contactsList
                                                        .filter(c => formData.contact_ids.includes(c.id))
                                                        .map((contact) => (
                                                            <Badge
                                                                key={contact.id}
                                                                variant="secondary"
                                                                className="pl-3 pr-1 py-1.5 bg-white border border-blue-300 text-blue-900 hover:bg-blue-100"
                                                            >
                                                                <span className="mr-2">
                                                                    <span className="font-medium">{contact.name}</span>
                                                                    <span className="text-xs text-blue-700 ml-1">({contact.email})</span>
                                                                </span>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleSelectContact(contact.id, false)}
                                                                    className="ml-1 rounded-full p-0.5 hover:bg-blue-200 transition-colors"
                                                                >
                                                                    <X className="h-3 w-3" />
                                                                </button>
                                                            </Badge>
                                                        ))}
                                                </div>
                                            </div>
                                        )}

                                        <div className="flex items-center space-x-2">
                                            <Checkbox
                                                id="select-all"
                                                checked={formData.contact_ids.length === filteredContacts.length && filteredContacts.length > 0}
                                                onCheckedChange={handleSelectAll}
                                            />
                                            <Label htmlFor="select-all" className="cursor-pointer">
                                                Select All ({filteredContacts.length})
                                            </Label>
                                        </div>

                                        {errors.contact_ids && (
                                            <Alert variant="destructive">
                                                <AlertDescription>{errors.contact_ids}</AlertDescription>
                                            </Alert>
                                        )}

                                        <ScrollArea className="h-[400px] rounded-md border p-4">
                                            <div className="space-y-3">
                                                {filteredContacts.map((contact) => (
                                                    <div key={contact.id} className="flex items-center space-x-2">
                                                        <Checkbox
                                                            id={`contact-${contact.id}`}
                                                            checked={formData.contact_ids.includes(contact.id)}
                                                            onCheckedChange={(checked) => handleSelectContact(contact.id, checked)}
                                                        />
                                                        <Label
                                                            htmlFor={`contact-${contact.id}`}
                                                            className="flex-1 cursor-pointer"
                                                        >
                                                            <div className="font-medium">{contact.name}</div>
                                                            <div className="text-sm text-gray-500">{contact.email}</div>
                                                        </Label>
                                                    </div>
                                                ))}
                                            </div>
                                        </ScrollArea>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <Button type="submit" size="lg">
                                <Send className="mr-2 h-4 w-4" />
                                Create & Send Campaign
                            </Button>
                        </div>
                    </form>

                    {/* Quick-Add Contact Modal */}
                    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                        <DialogContent>
                            <form onSubmit={handleCreateContact}>
                                <DialogHeader>
                                    <DialogTitle>Add New Contact</DialogTitle>
                                    <DialogDescription>
                                        Create a new contact to add to your recipients list.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4 py-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="modal-name">Name</Label>
                                        <Input
                                            id="modal-name"
                                            value={newContact.name}
                                            onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                                            placeholder="Enter contact name"
                                            disabled={isCreating}
                                        />
                                        {modalErrors.name && (
                                            <p className="text-sm text-red-500">{modalErrors.name}</p>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="modal-email">Email</Label>
                                        <Input
                                            id="modal-email"
                                            type="email"
                                            value={newContact.email}
                                            onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
                                            placeholder="Enter email address"
                                            disabled={isCreating}
                                        />
                                        {modalErrors.email && (
                                            <p className="text-sm text-red-500">{modalErrors.email}</p>
                                        )}
                                    </div>
                                </div>
                                <DialogFooter>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={handleCloseModal}
                                        disabled={isCreating}
                                    >
                                        Cancel
                                    </Button>
                                    <Button type="submit" disabled={isCreating}>
                                        {isCreating ? 'Adding...' : 'Add Contact'}
                                    </Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
