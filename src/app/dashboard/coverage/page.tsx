'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ShieldCheck } from 'lucide-react';

const coverageData = [
  { name: 'Hospitalization', used: 4000, total: 10000, description: 'Covers inpatient care, surgery, and hospital stays.' },
  { name: 'Dental Care', used: 500, total: 2000, description: 'Includes routine check-ups, cleanings, and major procedures.' },
  { name: 'Vision Care', used: 150, total: 500, description: 'For eye exams, glasses, and contact lenses.' },
  { name: 'Specialist Visits', used: 1200, total: 3000, description: 'Consultations with specialists like cardiologists, dermatologists, etc.' },
  { name: 'Prescription Drugs', used: 350, total: 2500, description: 'Coverage for prescribed medications.' },
  { name: 'Mental Health', used: 800, total: 1500, description: 'Therapy sessions and psychiatric care.' },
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
                ${item.used.toLocaleString()} / <span className="text-muted-foreground">${item.total.toLocaleString()}</span>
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
