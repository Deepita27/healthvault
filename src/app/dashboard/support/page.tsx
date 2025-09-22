
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LifeBuoy, Mail, Phone } from 'lucide-react';

export default function SupportPage() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
            <LifeBuoy className="h-8 w-8" />
            <div>
                <CardTitle>Support & Contact</CardTitle>
                <CardDescription>
                    Get help with your account, policy, or any technical issues.
                </CardDescription>
            </div>
        </CardHeader>
        <CardContent className="grid gap-8 md:grid-cols-2">
            <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2"><Phone className="h-5 w-5 text-primary" /> Phone Support</h3>
                <div>
                    <p className="font-medium">General Inquiries</p>
                    <a href="tel:1800-123-4567" className="text-primary hover:underline">1800-123-4567</a>
                    <p className="text-sm text-muted-foreground">Available 24/7</p>
                </div>
                 <div>
                    <p className="font-medium">Claims Department</p>
                    <a href="tel:1800-123-4568" className="text-primary hover:underline">1800-123-4568</a>
                    <p className="text-sm text-muted-foreground">Mon-Fri, 9am - 6pm</p>
                </div>
            </div>
             <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2"><Mail className="h-5 w-5 text-primary" /> Email Support</h3>
                <div>
                    <p className="font-medium">Customer Service</p>
                    <a href="mailto:support@healthvault.com" className="text-primary hover:underline">support@healthvault.com</a>
                    <p className="text-sm text-muted-foreground">Response within 24 hours</p>
                </div>
                 <div>
                    <p className="font-medium">Technical Help</p>
                    <a href="mailto:tech@healthvault.com" className="text-primary hover:underline">tech@healthvault.com</a>
                    <p className="text-sm text-muted-foreground">Response within 48 hours</p>
                </div>
            </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle>Frequently Asked Questions (FAQ)</CardTitle>
            <CardDescription>
                Looking for a quick answer? Our FAQ section covers common questions about claims, coverage, and account management.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <a href="#" className="text-primary font-medium hover:underline">
                Browse our FAQs
            </a>
        </CardContent>
      </Card>
    </div>
  );
}
