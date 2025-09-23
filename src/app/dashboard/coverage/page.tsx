'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';

type CoverageItem = {
  name: string;
  used: number;
  total: number;
  description: string;
};

export default function CoveragePage() {
  const [coverageData, setCoverageData] = useState<CoverageItem[]>([]);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setCoverageData(user.coverageData || []);
    }
  }, []);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-4">
        <ShieldCheck className="h-8 w-8" />
        <div>
          <CardTitle>Your Coverage Details</CardTitle>
          <CardDescription>
            A detailed breakdown of your policy limits and usage.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="grid gap-6">
        {coverageData.map((item) => (
          <div key={item.name} className="space-y-2">
            <div className="flex justify-between font-medium">
              <span>{item.name}</span>
              <span>
                ₹{item.used.toLocaleString('en-IN')} /{' '}
                <span className="text-muted-foreground">
                  ₹{item.total.toLocaleString('en-IN')}
                </span>
              </span>
            </div>
            <Progress value={(item.used / item.total) * 100} />
            <p className="text-sm text-muted-foreground">{item.description}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
