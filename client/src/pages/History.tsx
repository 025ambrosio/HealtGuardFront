import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import HistoryTable from '@/components/HistoryTable';
import { fetchData, isUseMockData } from '@/lib/api';
import { mockFetchData } from '@/lib/mockApi';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { queryClient } from '@/lib/queryClient';

export default function History() {
  const [usingFallback, setUsingFallback] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ['/api/data'],
    queryFn: async () => {
      if (isUseMockData()) {
        return mockFetchData(100);
      }
      try {
        const data = await fetchData(100);
        setUsingFallback(false);
        return data;
      } catch (error) {
        setUsingFallback(true);
        return mockFetchData(100);
      }
    },
    retry: false,
  });

  const handleRetryConnection = () => {
    setUsingFallback(false);
    queryClient.invalidateQueries();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-page-title">Health History</h1>
        <p className="text-muted-foreground mt-1">Recent health monitoring data</p>
      </div>
      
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
      
      <HistoryTable data={data || []} isLoading={isLoading} />
    </div>
  );
}
