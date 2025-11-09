import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import KpiCard from '@/components/KpiCard';
import HrChart from '@/components/HrChart';
import { fetchStats, fetchData } from '@/lib/api';
import { Heart, TrendingUp, Moon } from 'lucide-react';

export default function Dashboard() {
  const [lastUpdated, setLastUpdated] = useState<string>('');

  const { data: stats, isLoading: statsLoading, refetch: refetchStats } = useQuery({
    queryKey: ['/api/stats'],
    queryFn: fetchStats,
    retry: false,
  });

  const { data: chartData, isLoading: chartLoading, refetch: refetchChart } = useQuery({
    queryKey: ['/api/data'],
    queryFn: () => fetchData(120),
    retry: false,
  });

  const handleRefresh = async () => {
    await Promise.all([refetchStats(), refetchChart()]);
    setLastUpdated(new Date().toLocaleString());
  };

  useEffect(() => {
    setLastUpdated(new Date().toLocaleString());
    
    const interval = setInterval(() => {
      handleRefresh();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  if (statsLoading || chartLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-2">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Loading health data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Avg Heart Rate"
          value={stats?.avgHeartRate || 0}
          unit="bpm"
          icon={<Heart className="w-5 h-5" />}
        />
        <KpiCard
          label="Min Heart Rate"
          value={stats?.minHeartRate || 0}
          unit="bpm"
          icon={<TrendingUp className="w-5 h-5" />}
        />
        <KpiCard
          label="Max Heart Rate"
          value={stats?.maxHeartRate || 0}
          unit="bpm"
          icon={<TrendingUp className="w-5 h-5" />}
        />
        <KpiCard
          label="Steps Today"
          value={stats?.stepsToday?.toLocaleString() || 0}
          icon={<Moon className="w-5 h-5" />}
        />
      </div>

      <HrChart
        data={chartData || []}
        onRefresh={handleRefresh}
        lastUpdated={lastUpdated}
        isLoading={chartLoading}
      />
    </div>
  );
}
