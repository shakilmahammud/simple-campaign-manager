import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Mail, Users, Send, TrendingUp, Plus, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Dashboard({ stats, recentCampaigns }) {
    const statCards = [
        {
            title: 'Total Contacts',
            value: stats.totalContacts,
            icon: Users,
            description: 'Active email subscribers',
            color: 'text-blue-600',
            bgColor: 'bg-blue-100',
            link: route('contacts.index'),
        },
        {
            title: 'Campaigns Sent',
            value: stats.totalCampaigns,
            icon: Mail,
            description: 'Email campaigns created',
            color: 'text-purple-600',
            bgColor: 'bg-purple-100',
            link: route('campaigns.index'),
        },
        {
            title: 'Emails Delivered',
            value: stats.totalEmailsSent,
            icon: Send,
            description: 'Total emails sent',
            color: 'text-green-600',
            bgColor: 'bg-green-100',
        },
        {
            title: 'Delivery Rate',
            value: `${stats.deliveryRate}%`,
            icon: TrendingUp,
            description: 'Successful deliveries',
            color: 'text-orange-600',
            bgColor: 'bg-orange-100',
        },
    ];

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                        Dashboard
                    </h2>
                    <Link href={route('campaigns.create')}>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            New Campaign
                        </Button>
                    </Link>
                </div>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    {/* Welcome Message */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Welcome back! 👋</h1>
                        <p className="mt-2 text-gray-600">Here's an overview of your email campaign activity.</p>
                    </div>

                    {/* Stats Grid */}
                    <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {statCards.map((stat, index) => (
                            <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">
                                        {stat.title}
                                    </CardTitle>
                                    <div className={`rounded-full p-2 ${stat.bgColor}`}>
                                        <stat.icon className={`h-4 w-4 ${stat.color}`} />
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{stat.value}</div>
                                    <p className="text-xs text-muted-foreground">
                                        {stat.description}
                                    </p>
                                    {stat.link && (
                                        <Link href={stat.link} className="mt-2 inline-flex items-center text-sm text-blue-600 hover:text-blue-700">
                                            View all
                                            <ArrowRight className="ml-1 h-3 w-3" />
                                        </Link>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <div className="grid gap-6 lg:grid-cols-3">
                        {/* Recent Campaigns */}
                        <Card className="lg:col-span-2">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle>Recent Campaigns</CardTitle>
                                        <CardDescription>Your latest email campaigns</CardDescription>
                                    </div>
                                    <Link href={route('campaigns.index')}>
                                        <Button variant="outline" size="sm">
                                            View All
                                        </Button>
                                    </Link>
                                </div>
                            </CardHeader>
                            <CardContent>
                                {recentCampaigns.length > 0 ? (
                                    <div className="space-y-4">
                                        {recentCampaigns.map((campaign) => (
                                            <Link
                                                key={campaign.id}
                                                href={route('campaigns.show', campaign.id)}
                                                className="block rounded-lg border p-4 transition-colors hover:bg-gray-50"
                                            >
                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2">
                                                            <h3 className="font-semibold text-gray-900">
                                                                {campaign.subject}
                                                            </h3>
                                                            <Badge variant="secondary">
                                                                {campaign.sent_count}/{campaign.recipients_count}
                                                            </Badge>
                                                        </div>
                                                        <p className="mt-1 text-sm text-gray-600">
                                                            {campaign.recipients_count} recipients • {campaign.created_at_human}
                                                        </p>
                                                    </div>
                                                    {campaign.sent_count === campaign.recipients_count && (
                                                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                                                    )}
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="py-12 text-center">
                                        <Mail className="mx-auto h-12 w-12 text-gray-400" />
                                        <h3 className="mt-4 text-lg font-medium text-gray-900">No campaigns yet</h3>
                                        <p className="mt-2 text-sm text-gray-600">
                                            Get started by creating your first email campaign.
                                        </p>
                                        <Link href={route('campaigns.create')} className="mt-4 inline-block">
                                            <Button>
                                                <Plus className="mr-2 h-4 w-4" />
                                                Create Campaign
                                            </Button>
                                        </Link>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Quick Actions */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Quick Actions</CardTitle>
                                <CardDescription>Common tasks</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <Link href={route('campaigns.create')}>
                                    <Button className="w-full justify-start" variant="outline">
                                        <Send className="mr-2 h-4 w-4" />
                                        Create Campaign
                                    </Button>
                                </Link>
                                <Link href={route('contacts.index')}>
                                    <Button className="w-full justify-start" variant="outline">
                                        <Users className="mr-2 h-4 w-4" />
                                        Manage Contacts
                                    </Button>
                                </Link>
                                <Link href={route('campaigns.index')}>
                                    <Button className="w-full justify-start" variant="outline">
                                        <Mail className="mr-2 h-4 w-4" />
                                        View All Campaigns
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
