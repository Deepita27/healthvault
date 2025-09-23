'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Fingerprint, Lock, ShieldCheck, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export default function VerificationPage() {
  const router = useRouter();
  const [showInsuranceDetails, setShowInsuranceDetails] = useState(false);

  const handleVerificationSuccess = () => {
    setShowInsuranceDetails(true);
  };

  const handleNoInsurance = () => {
    router.push('/buy-insurance');
  };

  const closeDialogAndProceed = () => {
    setShowInsuranceDetails(false);
    router.push('/dashboard');
  };

  return (
    <>
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Fingerprint className="h-8 w-8" />
            <div>
              <CardTitle>Identity Verification</CardTitle>
              <CardDescription>
                Verify your identity to fetch and sync your insurance details securely.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <h3 className="font-medium">Aadhar Verification</h3>
            <div className="space-y-2">
              <Label htmlFor="aadhar">Aadhar Number</Label>
              <Input id="aadhar" placeholder="XXXX XXXX XXXX" defaultValue="5555 6666 7777" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="otp">Enter OTP</Label>
              <Input id="otp" placeholder="Enter the 6-digit OTP" defaultValue="123456" />
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={handleVerificationSuccess} className="w-full">
                Verify & Find Insurance
              </Button>
               <Button onClick={handleNoInsurance} variant="secondary" className="w-full">
                Verify (No Insurance Found)
              </Button>
            </div>
          </div>

          <Separator className="my-8" />

          <div className="space-y-4 text-center">
              <div className='flex items-center justify-center gap-2'>
                  <Lock className='h-5 w-5' />
                  <h3 className="font-medium">DigiLocker Integration</h3>
              </div>
              <p className='text-sm text-muted-foreground'>
                  Alternatively, log in with DigiLocker to automatically fetch your verified documents and insurance policies.
              </p>
            <Button variant="outline">Login with DigiLocker</Button>
          </div>
        </CardContent>
      </Card>

      <AlertDialog open={showInsuranceDetails} onOpenChange={setShowInsuranceDetails}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="flex items-center gap-4">
              <CheckCircle className="h-8 w-8 text-green-500" />
              <div>
                <AlertDialogTitle>Verification Successful!</AlertDialogTitle>
                <AlertDialogDescription>
                  We've found your insurance policy. Here are the details.
                </AlertDialogDescription>
              </div>
            </div>
          </AlertDialogHeader>
          <div className="space-y-4 py-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Provider</span>
              <span className="font-medium">ProHealth Assurance Inc.</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Plan Name</span>
              <span className="font-medium">Gold Tier Family Plan</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Policy Number</span>
              <span className="font-mono">POL-789XYZ</span>
            </div>
             <div className="flex justify-between">
              <span className="text-muted-foreground">Expires On</span>
              <span className="font-medium">December 31, 2024</span>
            </div>
          </div>
          <AlertDialogFooter>
            <AlertDialogAction onClick={closeDialogAndProceed}>OK</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
