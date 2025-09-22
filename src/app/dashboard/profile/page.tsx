'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { User, Shield, Camera } from 'lucide-react';

export default function ProfilePage() {

    const handleVerifyId = () => {
        // This would trigger the government ID verification flow
        alert("Starting Government ID Verification Flow (Prototype)...")
    }

  return (
    <div className="space-y-8">
        <Card>
            <CardHeader className="flex flex-row items-center gap-4">
                <User className="h-8 w-8" />
                <div>
                    <CardTitle>Patient Profile</CardTitle>
                    <CardDescription>Manage your personal and security information.</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <h3 className="font-semibold">Jane Doe</h3>
                    <p className="text-sm text-muted-foreground">patient@email.com</p>
                </div>
                <div>
                    <h3 className="font-semibold">Policy Number</h3>
                    <p className="text-sm text-muted-foreground font-mono">POL-789XYZ</p>
                </div>
                 <div>
                    <h3 className="font-semibold">Member Since</h3>
                    <p className="text-sm text-muted-foreground">January 1, 2022</p>
                </div>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                 <CardTitle>Security</CardTitle>
                 <CardDescription>Strengthen your account security.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Alert>
                    <Shield className="h-4 w-4" />
                    <AlertTitle>Government ID Verification</AlertTitle>
                    <AlertDescription className="mt-2 flex items-center justify-between">
                       <p>Optionally, verify your identity using a government-issued ID for enhanced security.</p>
                       <Button onClick={handleVerifyId}>
                            <Camera className="mr-2 h-4 w-4" />
                            Verify ID
                        </Button>
                    </AlertDescription>
                </Alert>
            </CardContent>
        </Card>
    </div>
  );
}
