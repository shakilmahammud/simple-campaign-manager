import { Head, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft, Mail, CheckCircle, XCircle, Clock } from 'lucide-react';

export default function Show({ campaign }) {
    const getStatusIcon = (status) => {
        switch (status) {
            case 'sent':
                return <CheckCircle className="h-4 w-4 text-green-500" />;
            case 'failed':
                return <XCircle className="h-4 w-4 text-red-500" />;
            case 'pending':
                return <Clock className="h-4 w-4 text-yellow-500" />;
            default:
                return null;
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'sent':
                return 'bg-green-500';
            case 'failed':
                return 'bg-red-500';
            case 'pending':
                return 'bg-yellow-500';
            default:
                return 'bg-gray-500';
        }
    };

    const sentCount = campaign.deliveries.filter(d => d.status === 'sent').length;
    const failedCount = campaign.deliveries.filter(d => d.status === 'failed').length;
    const pendingCount = campaign.deliveries.filter(d => d.status === 'pending').length;

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Campaign Details
                </h2>
            }
        >
            <Head title={`Campaign: ${campaign.subject}`} />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="mb-4">
                        <Button variant="outline" onClick={() => router.get(route('campaigns.index'))}>
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Campaigns
                        </Button>
                    </div>

                    <div className="grid gap-6 lg:grid-cols-3">
                        {/* Campaign Info */}
                        <Card className="lg:col-span-2">
                            <CardHeader>
                                <div className="flex items-start justify-between">
                                    <div>
                                        <CardTitle className="text-2xl">{campaign.subject}</CardTitle>
                                        <CardDescription className="mt-2">
                                            Created on {new Date(campaign.created_at).toLocaleString()}
                                        </CardDescription>
                                    </div>
                                    <Badge className={getStatusColor(campaign.status)}>
                                        {campaign.status}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div>
                                        <h3 className="font-semibold mb-2">Email Body:</h3>
                                        <div className="rounded-md bg-gray-50 dark:bg-gray-900 p-4 whitespace-pre-wrap">
                                            {campaign.body}
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Statistics */}
                        <div className="space-y-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Delivery Statistics</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Total Recipients</span>
                                        <span className="font-bold text-lg">{campaign.deliveries.length}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="flex items-center gap-2 text-sm">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Sent
                                        </span>
                                        <span className="font-semibold text-green-600">{sentCount}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="flex items-center gap-2 text-sm">
                                            <Clock className="h-4 w-4 text-yellow-500" />
                                            Pending
                                        </span>
                                        <span className="font-semibold text-yellow-600">{pendingCount}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="flex items-center gap-2 text-sm">
                                            <XCircle className="h-4 w-4 text-red-500" />
                                            Failed
                                        </span>
                                        <span className="font-semibold text-red-600">{failedCount}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Delivery Status Table */}
                    <Card className="mt-6">
                        <CardHeader>
                            <CardTitle>Delivery Status</CardTitle>
                            <CardDescription>Track the delivery status for each recipient</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Recipient</TableHead>
                                            <TableHead>Email</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>Sent At</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {campaign.deliveries.map((delivery) => (
                                            <TableRow key={delivery.id}>
                                                <TableCell className="font-medium">{delivery.contact.name}</TableCell>
                                                <TableCell>{delivery.contact.email}</TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        {getStatusIcon(delivery.status)}
                                                        <Badge variant="outline" className={getStatusColor(delivery.status)}>
                                                            {delivery.status}
                                                        </Badge>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    {delivery.sent_at
                                                        ? new Date(delivery.sent_at).toLocaleString()
                                                        : '-'}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
