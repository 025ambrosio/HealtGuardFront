import { useQuery } from '@tanstack/react-query';
import HistoryTable from '@/components/HistoryTable';
import { fetchData } from '@/lib/api';

export default function History() {
  const { data, isLoading } = useQuery({
    queryKey: ['/api/data'],
    queryFn: () => fetchData(100),
    retry: false,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-page-title">Health History</h1>
        <p className="text-muted-foreground mt-1">Recent health monitoring data</p>
      </div>
      
      <HistoryTable data={data || []} isLoading={isLoading} />
    </div>
  );
}
