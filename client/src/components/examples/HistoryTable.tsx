import HistoryTable from '../HistoryTable';

export default function HistoryTableExample() {
  const mockData = Array.from({ length: 10 }, (_, i) => ({
    time: new Date(Date.now() - i * 3600000).toISOString(),
    heartRate: 65 + Math.floor(Math.random() * 20),
    steps: Math.floor(Math.random() * 5000) + 3000,
    sleepHours: 6 + Math.floor(Math.random() * 3),
    user: `User${(i % 3) + 1}`,
  }));

  return (
    <div className="p-6 max-w-5xl">
      <HistoryTable data={mockData} />
    </div>
  );
}
