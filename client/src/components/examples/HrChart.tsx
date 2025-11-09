import HrChart from '../HrChart';

export default function HrChartExample() {
  const mockData = Array.from({ length: 20 }, (_, i) => ({
    time: new Date(Date.now() - (19 - i) * 60000).toISOString(),
    heartRate: 65 + Math.floor(Math.random() * 20),
  }));

  return (
    <div className="p-6 max-w-4xl">
      <HrChart
        data={mockData}
        onRefresh={() => console.log('Refresh clicked')}
        lastUpdated={new Date().toLocaleString()}
      />
    </div>
  );
}
