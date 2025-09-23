'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Shield } from 'lucide-react';
import { useEffect, useState } from 'react';

type PolicyDetails = {
  provider: string;
  policyNumber: string;
  planName: string;
  coveragePeriod: string;
  premium: string;
  deductible: string;
  outOfPocketMax: string;
};

export default function PolicyPage() {
  const [policyDetails, setPolicyDetails] = useState<PolicyDetails | null>(
    null
  );
  const [coveredServices, setCoveredServices] = useState<string[]>([]);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setPolicyDetails(user.policyDetails);
      setCoveredServices(user.coveredServices);
    }
  }, []);

  if (!policyDetails) {
    return (
      <div className="flex justify-center items-center h-full">
        <p>Loading policy details...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <Shield className="h-8 w-8" />
          <div>
            <CardTitle>Your Policy Details</CardTitle>
            <CardDescription>
              An overview of your current health insurance plan.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <h3 className="font-semibold">Insurance Provider</h3>
            <p className="text-muted-foreground">{policyDetails.provider}</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold">Policy Number</h3>
            <p className="font-mono text-sm text-muted-foreground">
              {policyDetails.policyNumber}
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold">Plan Name</h3>
            <p className="text-muted-foreground">{policyDetails.planName}</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold">Coverage Period</h3>
            <p className="text-muted-foreground">
              {policyDetails.coveragePeriod}
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold">Annual Premium</h3>
            <p className="text-muted-foreground">{policyDetails.premium}</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold">Family Deductible</h3>
            <p className="text-muted-foreground">{policyDetails.deductible}</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold">Out-of-Pocket Maximum</h3>
            <p className="text-muted-foreground">
              {policyDetails.outOfPocketMax}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Covered Services</CardTitle>
          <CardDescription>
            A summary of services covered under your plan. For full details,
            refer to your policy document.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 list-disc list-inside text-muted-foreground">
            {coveredServices.map((service, index) => (
              <li key={index}>{service}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
