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

const allClaims = [
    { id: 'CLM-001', service: 'Annual Check-up', date: '2023-10-26', amount: 12500, status: 'Approved' },
    { id: 'CLM-002', service: 'Dental Cleaning', date: '2023-11-05', amount: 6250, status: 'Approved' },
    { id: 'CLM-003', service: 'MRI Scan', date: '2023-11-10', amount: 66000, status: 'Under Review' },
    { id: 'CLM-004', service: 'Prescription Refill', date: '2023-11-12', amount: 4150, status: 'Approved' },
    { id: 'CLM-005', service: 'Chiropractor Visit', date: '2023-11-15', amount: 10000, status: 'Rejected' },
    { id: 'CLM-006', service: 'Physical Therapy Session', date: '2023-10-20', amount: 20000, status: 'Approved' },
    { id: 'CLM-007', service: 'Vision Exam', date: '2023-10-18', amount: 8300, status: 'Approved' },
    { id: 'CLM-008', service: 'Emergency Room Visit', date: '2023-09-30', amount: 100000, status: 'Under Review' },
    { id: 'CLM-009', service: 'Flu Shot', date: '2023-09-25', amount: 3300, status: 'Approved' },
    { id: 'CLM-010', service: 'Dermatologist Consultation', date: '2023-09-15', amount: 15000, status: 'Rejected' },
];

export default function ClaimsPage() {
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
            {allClaims.map((claim) => (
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
                        claim.status === 'Approved' ? 'bg-green-600/20 text-green-400 border-green-600/20' : 
                        claim.status === 'Under Review' ? 'bg-yellow-600/20 text-yellow-400 border-yellow-600/20' : ''
                    }
                  >
                    {claim.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">₹{claim.amount.toLocaleString('en-IN')}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
