import KpiCard from '../KpiCard';
import { Heart } from 'lucide-react';

export default function KpiCardExample() {
  return (
    <div className="p-6 max-w-sm">
      <KpiCard
        label="Avg Heart Rate"
        value={72}
        unit="bpm"
        trend="up"
        trendValue="+2 from yesterday"
        icon={<Heart className="w-5 h-5" />}
      />
    </div>
  );
}
