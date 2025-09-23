'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Fingerprint, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

export default function VerificationPage() {
  return (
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
            <Input id="aadhar" placeholder="XXXX XXXX XXXX" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="otp">Enter OTP</Label>
            <Input id="otp" placeholder="Enter the 6-digit OTP sent to your registered mobile" />
          </div>
          <Button>Verify with Aadhar</Button>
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
          <Button variant="secondary">Login with DigiLocker</Button>
        </div>
      </CardContent>
    </Card>
  );
}
