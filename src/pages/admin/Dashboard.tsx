import { useState, useEffect } from 'react';
import { api, DashboardStats, ActivityLog } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  FolderKanban, 
  Layers, 
  Briefcase, 
  MessageSquare, 
  Star,
  Activity
} from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activityLog, setActivityLog] = useState<ActivityLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsData, logData] = await Promise.all([
          api.getDashboardStats(),
          api.getActivityLog(),
        ]);
        setStats(statsData);
        setActivityLog(logData.slice(0, 10));
      } catch (error) {
        console.error('Failed to fetch dashboard data');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  const statCards = [
    { label: 'Projects', value: stats?.projects || 0, icon: FolderKanban, color: 'bg-blue-600' },
    { label: 'Categories', value: stats?.categories || 0, icon: Layers, color: 'bg-green-600' },
    { label: 'Services', value: stats?.services || 0, icon: Briefcase, color: 'bg-yellow-600' },
    { label: 'Testimonials', value: stats?.testimonials || 0, icon: Star, color: 'bg-purple-600' },
    { label: 'Messages', value: stats?.messages || 0, icon: MessageSquare, color: 'bg-pink-600', badge: stats?.unreadMessages },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.label} className="bg-gray-800 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">{stat.label}</p>
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                  {stat.badge !== undefined && stat.badge > 0 && (
                    <p className="text-sm text-purple-400">{stat.badge} unread</p>
                  )}
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <stat.icon className="text-white" size={24} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Activity size={20} />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          {activityLog.length === 0 ? (
            <p className="text-gray-400">No recent activity</p>
          ) : (
            <div className="space-y-4">
              {activityLog.map((log) => (
                <div
                  key={log.id}
                  className="flex items-start gap-4 p-3 rounded-lg bg-gray-700/50"
                >
                  <div className="flex-1">
                    <p className="text-white font-medium capitalize">
                      {log.action.replace(/_/g, ' ')}
                    </p>
                    {log.details && (
                      <p className="text-sm text-gray-400">{log.details}</p>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">
                    {new Date(log.created_at).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
