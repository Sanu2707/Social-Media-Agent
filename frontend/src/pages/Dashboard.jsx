import { useEffect, useState } from "react";

import Layout from "../components/layout/Layout";
import { getDashboard } from "../services/dashboardService";

import StatsCards from "../components/dashboard/StatsCards";
import RecentDrafts from "../components/dashboard/RecentDrafts";
import UpcomingSchedules from "../components/dashboard/UpcomingSchedules";
import RecentPublications from "../components/dashboard/RecentPublications";

import PostsChart from "../components/dashboard/charts/PostsChart";
import PlatformChart from "../components/dashboard/charts/PlatformChart";

import QuickActions from "../components/dashboard/QuickActions";
import ActivityFeed from "../components/dashboard/ActivityFeed";
import TodaySchedule from "../components/dashboard/TodaySchedule";
import SystemStatus from "../components/dashboard/SystemStatus";

function Dashboard() {
    const [dashboard, setDashboard] = useState(null);

    const loadDashboard = async () => {
        try {
            const data = await getDashboard();
            setDashboard(data);
        } catch (err) {
            console.error("Dashboard Error:", err);
        }
    };

    useEffect(() => {
        loadDashboard();

        const interval = setInterval(() => {
            loadDashboard();
        }, 30000);

        return () => clearInterval(interval);
    }, []);

    if (!dashboard) {
        return (
            <Layout>
                <div className="flex justify-center items-center h-96">
                    <p className="text-lg font-semibold">
                        Loading Dashboard...
                    </p>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <h1 className="text-4xl font-bold mb-8">
                Dashboard
            </h1>

            {/* Statistics */}
            <StatsCards stats={dashboard.stats} />

            {/* Charts */}
            <div className="grid grid-cols-3 gap-6 mt-8">
                <div className="col-span-2">
                    <PostsChart
                        data={dashboard.posts_chart || []}
                    />
                </div>

                <PlatformChart
                    data={dashboard.platform_distribution || []}
                />
            </div>

            {/* Quick Actions */}
            <div className="mt-8">
                <QuickActions />
            </div>

            {/* Activity Feed + Right Sidebar */}
            <div className="grid grid-cols-3 gap-6 mt-8">
                <div className="col-span-2">
                    <ActivityFeed
                        drafts={dashboard.recent_drafts || []}
                        schedules={dashboard.upcoming_schedules || []}
                        publications={dashboard.recent_publications || []}
                    />
                </div>

                <div className="space-y-6">
                    <TodaySchedule
                        schedules={dashboard.upcoming_schedules || []}
                    />

                    <SystemStatus />
                </div>
            </div>

            {/* Drafts + Schedules */}
            <div className="grid grid-cols-2 gap-6 mt-8">
                <RecentDrafts
                    drafts={dashboard.recent_drafts || []}
                />

                <UpcomingSchedules
                    schedules={dashboard.upcoming_schedules || []}
                />
            </div>

            {/* Publications */}
            <div className="mt-8">
                <RecentPublications
                    publications={dashboard.recent_publications || []}
                />
            </div>
        </Layout>
    );
}

export default Dashboard;