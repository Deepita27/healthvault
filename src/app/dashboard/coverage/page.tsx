'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ShieldCheck } from 'lucide-react';

const coverageData = [
  { name: 'Hospitalization', used: 332000, total: 830000, description: 'Covers inpatient care, surgery, and hospital stays.' },
  { name: 'Dental Care', used: 41500, total: 166000, description: 'Includes routine check-ups, cleanings, and major procedures.' },
  { name: 'Vision Care', used: 12450, total: 41500, description: 'For eye exams, glasses, and contact lenses.' },
  { name: 'Specialist Visits', used: 99600, total: 249000, description: 'Consultations with specialists like cardiologists, dermatologists, etc.' },
  { name: 'Prescription Drugs', used: 29050, total: 207500, description: 'Coverage for prescribed medications.' },
  { name: 'Mental Health', used: 66400, total: 124500, description: 'Therapy sessions and psychiatric care.' },
];

export default function CoveragePage() {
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
                ₹{item.used.toLocaleString('en-IN')} / <span className="text-muted-foreground">₹{item.total.toLocaleString('en-IN')}</span>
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
