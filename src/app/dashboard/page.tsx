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
import { useEffect, useState } from 'react';

type CoverageItem = {
  name: string;
  used: number;
  total: number;
  fill: string;
};

type Claim = {
  id: string;
  service: string;
  date: string;
  amount: number;
  status: 'Approved' | 'Under Review' | 'Rejected';
};

export default function DashboardPage() {
  const [coverageData, setCoverageData] = useState<CoverageItem[]>([]);
  const [recentClaims, setRecentClaims] = useState<Claim[]>([]);
  const [outOfPocket, setOutOfPocket] = useState(0);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setCoverageData(user.dashboardCoverageData || []);
      setRecentClaims(user.claimsData || []);
      setOutOfPocket(
        user.claimsData
          .filter((c: Claim) => c.status === 'Rejected')
          .reduce((acc: number, c: Claim) => acc + c.amount, 0)
      );
    }
  }, []);

  const totalCoverage = coverageData.reduce((acc, item) => acc + item.total, 0);
  const totalUsed = coverageData.reduce((acc, item) => acc + item.used, 0);
  const overallProgress =
    totalCoverage > 0 ? (totalUsed / totalCoverage) * 100 : 0;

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
            <div className="text-2xl font-bold">
              ₹{totalUsed.toLocaleString('en-IN')} / ₹
              {totalCoverage.toLocaleString('en-IN')}
            </div>
            <p className="text-xs text-muted-foreground">used this year</p>
            <Progress value={overallProgress} className="mt-4" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Approved Claims
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {recentClaims.filter((c) => c.status === 'Approved').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Total claims approved
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Claims</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {recentClaims.filter((c) => c.status === 'Under Review').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Currently under review
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Out-of-Pocket</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₹{outOfPocket.toLocaleString('en-IN')}
            </div>
            <p className="text-xs text-muted-foreground">
              From rejected or partial claims
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Smart Coverage Visualizer</CardTitle>
            <CardDescription>
              Your remaining coverage limits for the year.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={coverageData}
                layout="vertical"
                margin={{ left: 10 }}
              >
                <XAxis
                  type="number"
                  hide
                  tickFormatter={(value) =>
                    `₹${Number(value).toLocaleString('en-IN')}`
                  }
                />
                <YAxis
                  dataKey="name"
                  type="category"
                  tickLine={false}
                  axisLine={false}
                  stroke="hsl(var(--foreground))"
                  fontSize={12}
                  width={80}
                />
                <Bar
                  dataKey="used"
                  stackId="a"
                  fill="hsl(var(--chart-1))"
                  radius={[4, 4, 4, 4]}
                />
                <Bar
                  dataKey="remaining"
                  stackId="a"
                  fill="hsl(var(--chart-2))"
                  radius={[4, 4, 4, 4]}
                  formatter={(value, name, props) =>
                    props.payload.total - props.payload.used
                  }
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Claims</CardTitle>
            <CardDescription>
              Notifications on your recent claim activity.
            </CardDescription>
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
                      <div className="text-sm text-muted-foreground">
                        {claim.date}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          claim.status === 'Approved'
                            ? 'default'
                            : claim.status === 'Rejected'
                            ? 'destructive'
                            : 'secondary'
                        }
                        className={
                          claim.status === 'Approved'
                            ? 'bg-green-600/20 text-green-400 border-green-600/20'
                            : claim.status === 'Under Review'
                            ? 'bg-yellow-600/20 text-yellow-400 border-yellow-600/20'
                            : ''
                        }
                      >
                        {claim.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      ₹{claim.amount.toLocaleString('en-IN')}
                    </TableCell>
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
