'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Edit } from 'lucide-react';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function ProfilePage() {
  const [user, setUser] = useState({
    fullName: '',
    dob: '',
    address: '',
    phone: '',
    email: '', 
    policyNumber: '', 
    memberSince: ''
  });

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setUser({
            fullName: parsedUser.fullName || 'Not Provided',
            dob: parsedUser.dob || 'Not Provided',
            address: parsedUser.address || 'Not Provided',
            phone: parsedUser.phone || 'Not Provided',
            email: parsedUser.email || 'patient@email.com',
            policyNumber: 'POL-789XYZ',
            memberSince: 'January 1, 2022'
        });
    }
  }, []);

  return (
    <div className="space-y-8">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-4">
                    <User className="h-8 w-8" />
                    <div>
                        <CardTitle>Patient Profile</CardTitle>
                        <CardDescription>Manage your personal and security information.</CardDescription>
                    </div>
                </div>
                 <Button variant="outline" size="sm" asChild>
                    <Link href="/dashboard/personal-details">
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Profile
                    </Link>
                </Button>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
                <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Full Name</p>
                    <p>{user.fullName}</p>
                </div>
                 <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Date of Birth</p>
                    <p>{user.dob}</p>
                </div>
                 <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Contact Email</p>
                    <p className="text-sm">{user.email}</p>
                </div>
                 <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Phone Number</p>
                    <p>{user.phone}</p>
                </div>
                <div className="space-y-1 md:col-span-2">
                    <p className="text-sm font-medium text-muted-foreground">Address</p>
                    <p>{user.address}</p>
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Policy Number</p>
                    <p className="font-mono text-sm">{user.policyNumber}</p>
                </div>
                 <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Member Since</p>
                    <p>{user.memberSince}</p>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
