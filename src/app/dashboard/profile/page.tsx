'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { User } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ProfilePage() {
  const [user, setUser] = useState({email: '', policyNumber: '', memberSince: ''});

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setUser({
            email: parsedUser.email || 'patient@email.com',
            policyNumber: 'POL-789XYZ',
            memberSince: 'January 1, 2022'
        });
    }
  }, []);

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
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
                <div>
                    <h3 className="font-semibold">Policy Number</h3>
                    <p className="text-sm text-muted-foreground font-mono">{user.policyNumber}</p>
                </div>
                 <div>
                    <h3 className="font-semibold">Member Since</h3>
                    <p className="text-sm text-muted-foreground">{user.memberSince}</p>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
