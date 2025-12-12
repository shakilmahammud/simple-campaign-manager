import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus, Eye } from 'lucide-react';

export default function Index({ campaigns }) {
    const getStatusColor = (status) => {
        switch (status) {
            case 'draft':
                return 'bg-gray-500';
            case 'sending':
                return 'bg-blue-500';
            case 'completed':
                return 'bg-green-500';
            default:
                return 'bg-gray-500';
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Campaigns
                </h2>
            }
        >
            <Head title="Campaigns" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="mb-6 flex justify-end">
                        <Link href={route('campaigns.create')}>
                            <Button>
                                <Plus className="mr-2 h-4 w-4" />
                                Create Campaign
                            </Button>
                        </Link>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {campaigns.data.map((campaign) => (
                            <Card key={campaign.id}>
                                <CardHeader>
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <CardTitle className="line-clamp-1">{campaign.subject}</CardTitle>
                                            <CardDescription className="mt-2">
                                                Created {new Date(campaign.created_at).toLocaleDateString()}
                                            </CardDescription>
                                        </div>
                                        <Badge className={getStatusColor(campaign.status)}>
                                            {campaign.status}
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600 dark:text-gray-400">Total Recipients:</span>
                                            <span className="font-medium">{campaign.total_recipients || 0}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600 dark:text-gray-400">Sent:</span>
                                            <span className="font-medium text-green-600">{campaign.sent_count || 0}</span>
                                        </div>
                                        <Link href={route('campaigns.show', campaign.id)}>
                                            <Button variant="outline" className="w-full mt-4">
                                                <Eye className="mr-2 h-4 w-4" />
                                                View Details
                                            </Button>
                                        </Link>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="mt-6 flex items-center justify-between">
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                            Showing {campaigns.from} to {campaigns.to} of {campaigns.total} campaigns
                        </div>
                        <div className="flex gap-2">
                            {campaigns.links.map((link, index) => (
                                <Button
                                    key={index}
                                    variant={link.active ? 'default' : 'outline'}
                                    size="sm"
                                    disabled={!link.url}
                                    onClick={() => link.url && router.get(link.url)}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
