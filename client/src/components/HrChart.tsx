import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface HrChartProps {
  data: { time: string; heartRate: number }[];
  onRefresh?: () => void;
  lastUpdated?: string;
  isLoading?: boolean;
}

export default function HrChart({ data, onRefresh, lastUpdated, isLoading }: HrChartProps) {
  const chartData = {
    labels: data.map(d => {
      const date = new Date(d.time);
      return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    }),
    datasets: [
      {
        label: 'Heart Rate',
        data: data.map(d => d.heartRate),
        borderColor: 'hsl(217, 91%, 48%)',
        backgroundColor: 'hsla(217, 91%, 48%, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 4,
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
        backgroundColor: 'hsl(0, 0%, 10%)',
        titleColor: 'hsl(0, 0%, 95%)',
        bodyColor: 'hsl(0, 0%, 95%)',
        borderColor: 'hsl(217, 91%, 48%)',
        borderWidth: 1,
        padding: 12,
        displayColors: false,
        callbacks: {
          label: function(context: any) {
            return `${context.parsed.y} bpm`;
          }
        }
      },
    },
    scales: {
      x: {
        grid: {
          display: true,
          color: 'hsl(0, 0%, 90%)',
        },
        ticks: {
          color: 'hsl(0, 3%, 25%)',
          maxRotation: 0,
          autoSkip: true,
          maxTicksLimit: 8,
        },
      },
      y: {
        grid: {
          display: true,
          color: 'hsl(0, 0%, 90%)',
        },
        ticks: {
          color: 'hsl(0, 3%, 25%)',
          callback: function(value: any) {
            return value + ' bpm';
          }
        },
      },
    },
    interaction: {
      mode: 'nearest' as const,
      axis: 'x' as const,
      intersect: false,
    },
  };

  return (
    <Card data-testid="card-chart">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <h3 className="text-xl font-semibold" data-testid="text-chart-title">Heart Rate Trend</h3>
        <Button
          onClick={onRefresh}
          disabled={isLoading}
          size="sm"
          variant="outline"
          className="gap-2"
          data-testid="button-refresh"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          Update Now
        </Button>
      </CardHeader>
      <CardContent>
        <div className="h-80" data-testid="chart-container">
          <Line data={chartData} options={options} />
        </div>
        {lastUpdated && (
          <p className="text-xs text-muted-foreground mt-2 text-right" data-testid="text-last-updated">
            Last updated: {lastUpdated}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
