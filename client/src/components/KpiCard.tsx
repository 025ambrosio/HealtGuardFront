import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface KpiCardProps {
  label: string;
  value: string | number;
  unit?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  icon?: React.ReactNode;
}

export default function KpiCard({ label, value, unit, trend, trendValue, icon }: KpiCardProps) {
  const getTrendIcon = () => {
    if (!trend) return null;
    
    const iconClass = "w-4 h-4";
    if (trend === 'up') return <TrendingUp className={iconClass} />;
    if (trend === 'down') return <TrendingDown className={iconClass} />;
    return <Minus className={iconClass} />;
  };

  const getTrendColor = () => {
    if (trend === 'up') return 'text-green-600';
    if (trend === 'down') return 'text-red-600';
    return 'text-muted-foreground';
  };

  return (
    <Card data-testid={`card-kpi-${label.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground" data-testid={`text-label-${label.toLowerCase().replace(/\s+/g, '-')}`}>
            {label}
          </p>
          {icon && <div className="text-muted-foreground">{icon}</div>}
        </div>
        
        <div className="flex items-baseline gap-2">
          <p className="text-4xl font-bold" data-testid={`text-value-${label.toLowerCase().replace(/\s+/g, '-')}`}>
            {value}
          </p>
          {unit && <span className="text-lg text-muted-foreground">{unit}</span>}
        </div>
        
        {trend && trendValue && (
          <div className={`flex items-center gap-1 mt-2 text-sm ${getTrendColor()}`} data-testid={`text-trend-${label.toLowerCase().replace(/\s+/g, '-')}`}>
            {getTrendIcon()}
            <span>{trendValue}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
