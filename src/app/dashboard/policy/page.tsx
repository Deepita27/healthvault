'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield } from 'lucide-react';

const policyDetails = {
    provider: 'ProHealth Assurance Inc.',
    policyNumber: 'POL-789XYZ',
    planName: 'Gold Tier Family Plan',
    coveragePeriod: 'January 1, 2024 - December 31, 2024',
    premium: '₹41,500 Annually',
    deductible: '₹41,500 per family',
    outOfPocketMax: '₹124,500 per family',
};

const coveredServices = [
    'Inpatient Hospitalization (Up to ₹8,30,000)',
    'Outpatient Specialist Visits (90% covered after deductible)',
    'Emergency Room Services',
    'Prescription Drugs (Tiered copay)',
    'Preventive Care (100% covered)',
    'Dental & Vision (Basic coverage included)',
    'Maternity Care',
];

export default function PolicyPage() {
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
                <p className="font-mono text-sm text-muted-foreground">{policyDetails.policyNumber}</p>
            </div>
             <div className="space-y-2">
                <h3 className="font-semibold">Plan Name</h3>
                <p className="text-muted-foreground">{policyDetails.planName}</p>
            </div>
             <div className="space-y-2">
                <h3 className="font-semibold">Coverage Period</h3>
                <p className="text-muted-foreground">{policyDetails.coveragePeriod}</p>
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
                <p className="text-muted-foreground">{policyDetails.outOfPocketMax}</p>
            </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle>Covered Services</CardTitle>
            <CardDescription>A summary of services covered under your plan. For full details, refer to your policy document.</CardDescription>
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
