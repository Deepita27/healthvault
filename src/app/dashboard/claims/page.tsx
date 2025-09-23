'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { FileText } from 'lucide-react';
import { useEffect, useState } from 'react';

type Claim = {
  id: string;
  service: string;
  date: string;
  amount: number;
  status: 'Approved' | 'Under Review' | 'Rejected';
};

export default function ClaimsPage() {
  const [claims, setClaims] = useState<Claim[]>([]);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setClaims(user.claimsData || []);
    }
  }, []);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-4">
        <FileText className="h-8 w-8" />
        <div>
          <CardTitle>All Claims</CardTitle>
          <CardDescription>
            View the status and details of all your submitted claims.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Claim ID</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {claims.map((claim) => (
              <TableRow key={claim.id}>
                <TableCell className="font-mono text-xs">{claim.id}</TableCell>
                <TableCell className="font-medium">{claim.service}</TableCell>
                <TableCell>{claim.date}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      claim.status === 'Approved'
                        ? 'default'
                        : claim.status === 'Rejected'
                        ? 'destructive'
                        : 'secondary'
                    }
                    className={
                      claim.status === 'Approved'
                        ? 'bg-green-600/20 text-green-400 border-green-600/20'
                        : claim.status === 'Under Review'
                        ? 'bg-yellow-600/20 text-yellow-400 border-yellow-600/20'
                        : ''
                    }
                  >
                    {claim.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  ₹{claim.amount.toLocaleString('en-IN')}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
