'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const coverageData = [
  { name: 'Hospitalization', used: 332000, total: 830000, fill: 'var(--color-hospitalization)' },
  { name: 'Dental', used: 41500, total: 166000, fill: 'var(--color-dental)' },
  { name: 'Vision', used: 12450, total: 41500, fill: 'var(--color-vision)' },
  { name: 'Specialist', used: 99600, total: 249000, fill: 'var(--color-specialist)' },
];

const recentClaims = [
    { id: 'CLM-001', service: 'Annual Check-up', date: '2023-10-26', amount: 12500, status: 'Approved' },
    { id: 'CLM-002', service: 'Dental Cleaning', date: '2023-11-05', amount: 6250, status: 'Approved' },
    { id: 'CLM-003', service: 'MRI Scan', date: '2023-11-10', amount: 66000, status: 'Under Review' },
    { id: 'CLM-004', service: 'Prescription Refill', date: '2023-11-12', amount: 4150, status: 'Approved' },
    { id: 'CLM-005', service: 'Chiropractor Visit', date: '2023-11-15', amount: 10000, status: 'Rejected' },
];


export default function DashboardPage() {
  const totalCoverage = coverageData.reduce((acc, item) => acc + item.total, 0);
  const totalUsed = coverageData.reduce((acc, item) => acc + item.used, 0);
  const overallProgress = (totalUsed / totalCoverage) * 100;

  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Overall Coverage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{totalUsed.toLocaleString('en-IN')} / ₹{totalCoverage.toLocaleString('en-IN')}</div>
            <p className="text-xs text-muted-foreground">
              used this year
            </p>
            <Progress value={overallProgress} className="mt-4" />
          </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Approved Claims</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{recentClaims.filter(c => c.status === 'Approved').length}</div>
                <p className="text-xs text-muted-foreground">Total claims approved</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending Claims</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{recentClaims.filter(c => c.status === 'Under Review').length}</div>
                <p className="text-xs text-muted-foreground">Currently under review</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Out-of-Pocket</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">₹10,000</div>
                <p className="text-xs text-muted-foreground">From rejected or partial claims</p>
            </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Smart Coverage Visualizer</CardTitle>
            <CardDescription>Your remaining coverage limits for the year.</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={coverageData} layout="vertical" margin={{ left: 10 }}>
                <XAxis type="number" hide tickFormatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`} />
                <YAxis
                  dataKey="name"
                  type="category"
                  tickLine={false}
                  axisLine={false}
                  stroke="hsl(var(--foreground))"
                  fontSize={12}
                  width={80}
                />
                <Bar dataKey="used" stackId="a" fill="hsl(var(--primary))" radius={[4, 4, 4, 4]} />
                <Bar dataKey="remaining" stackId="a" fill="hsl(var(--secondary))" radius={[4, 4, 4, 4]}
                    formatter={(value, name, props) => props.payload.total - props.payload.used}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Claims</CardTitle>
            <CardDescription>Notifications on your recent claim activity.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentClaims.slice(0, 5).map((claim) => (
                  <TableRow key={claim.id}>
                    <TableCell>
                      <div className="font-medium">{claim.service}</div>
                      <div className="text-sm text-muted-foreground">{claim.date}</div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={
                            claim.status === 'Approved' ? 'default' : claim.status === 'Rejected' ? 'destructive' : 'secondary'
                        }
                        className={
                            claim.status === 'Approved' ? 'bg-green-600/20 text-green-400 border-green-600/20' : 
                            claim.status === 'Under Review' ? 'bg-yellow-600/20 text-yellow-400 border-yellow-600/20' : ''
                        }
                      >
                        {claim.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">₹{claim.amount.toLocaleString('en-IN')}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
