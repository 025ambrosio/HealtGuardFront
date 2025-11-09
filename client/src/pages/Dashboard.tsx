import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import KpiCard from '@/components/KpiCard';
import HrChart from '@/components/HrChart';
import { fetchStats, fetchData, isUseMockData } from '@/lib/api';
import { mockFetchStats, mockFetchData } from '@/lib/mockApi';
import { Heart, TrendingUp, TrendingDown, Footprints, AlertCircle, RefreshCw } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { queryClient } from '@/lib/queryClient';

export default function Dashboard() {
  const [lastUpdated, setLastUpdated] = useState<string>('');
  const [usingFallback, setUsingFallback] = useState(false);

  const { data: stats, isLoading: statsLoading, refetch: refetchStats, error: statsError } = useQuery({
    queryKey: ['/api/stats'],
    queryFn: async () => {
      if (isUseMockData()) {
        return mockFetchStats();
      }
      try {
        const data = await fetchStats();
        setUsingFallback(false);
        return data;
      } catch (error) {
        setUsingFallback(true);
        return mockFetchStats();
      }
    },
    retry: false,
  });

  const { data: chartData, isLoading: chartLoading, refetch: refetchChart, error: chartError } = useQuery({
    queryKey: ['/api/data'],
    queryFn: async () => {
      if (isUseMockData()) {
        return mockFetchData(120);
      }
      try {
        const data = await fetchData(120);
        setUsingFallback(false);
        return data;
      } catch (error) {
        setUsingFallback(true);
        return mockFetchData(120);
      }
    },
    retry: false,
  });

  const handleRefresh = async () => {
    await Promise.all([refetchStats(), refetchChart()]);
    setLastUpdated(new Date().toLocaleString());
  };

  const handleRetryConnection = () => {
    setUsingFallback(false);
    queryClient.invalidateQueries();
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
      {usingFallback && !isUseMockData() && (
        <Alert data-testid="alert-fallback">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="flex items-center justify-between gap-4">
            <span>Unable to connect to API. Showing sample data.</span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRetryConnection}
              className="gap-2"
              data-testid="button-retry-api"
            >
              <RefreshCw className="w-4 h-4" />
              Retry Connection
            </Button>
          </AlertDescription>
        </Alert>
      )}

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
          icon={<TrendingDown className="w-5 h-5" />}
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
          icon={<Footprints className="w-5 h-5" />}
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
