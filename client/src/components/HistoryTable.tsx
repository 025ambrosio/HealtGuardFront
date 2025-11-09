import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HealthData } from '@/lib/api';

interface HistoryTableProps {
  data: HealthData[];
  isLoading?: boolean;
}

export default function HistoryTable({ data, isLoading }: HistoryTableProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Health History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-12">
            <div className="animate-pulse text-muted-foreground">Loading...</div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Health History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-12 text-muted-foreground">
            No data available
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="card-history">
      <CardHeader>
        <CardTitle>Health History</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[25%]" data-testid="header-time">Time</TableHead>
                <TableHead className="w-[20%]" data-testid="header-heart-rate">Heart Rate</TableHead>
                <TableHead className="w-[20%]" data-testid="header-steps">Steps</TableHead>
                <TableHead className="w-[20%]" data-testid="header-sleep">Sleep Hours</TableHead>
                <TableHead className="w-[15%]" data-testid="header-user">User</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((row, index) => (
                <TableRow key={index} data-testid={`row-history-${index}`}>
                  <TableCell className="font-medium" data-testid={`cell-time-${index}`}>
                    {new Date(row.time).toLocaleString()}
                  </TableCell>
                  <TableCell data-testid={`cell-heart-rate-${index}`}>{row.heartRate} bpm</TableCell>
                  <TableCell data-testid={`cell-steps-${index}`}>{row.steps.toLocaleString()}</TableCell>
                  <TableCell data-testid={`cell-sleep-${index}`}>{row.sleepHours}h</TableCell>
                  <TableCell data-testid={`cell-user-${index}`}>{row.user}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
