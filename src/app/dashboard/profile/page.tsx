'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { User } from 'lucide-react';

export default function ProfilePage() {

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
    </div>
  );
}
