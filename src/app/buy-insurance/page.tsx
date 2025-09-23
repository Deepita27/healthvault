'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { LifeBuoy, Check,Zap } from 'lucide-react';
import Link from 'next/link';

const plans = [
    {
        name: 'Bronze Plan',
        price: '₹4,150',
        features: ['Basic Hospitalization (Up to ₹2,00,000)', 'Limited Outpatient Care', 'Annual Health Check-up'],
        icon: <Zap className="h-10 w-10 text-yellow-600" />,
        buttonVariant: 'outline'
    },
    {
        name: 'Silver Plan',
        price: '₹12,450',
        features: ['Wider Hospitalization (Up to ₹5,00,000)', 'Dental & Vision Included', 'Specialist Consultations'],
        icon: <Zap className="h-10 w-10 text-gray-400" />,
        buttonVariant: 'secondary'
    },
    {
        name: 'Gold Plan',
        price: '₹24,900',
        features: ['Comprehensive Coverage (Up to ₹10,00,000)', 'Maternity & Critical Illness Cover', 'Global Coverage'],
        icon: <Zap className="h-10 w-10 text-yellow-400" />,
        buttonVariant: 'default'
    }
];

export default function BuyInsurancePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <LifeBuoy className="h-6 w-6 text-primary" />
            <span className="text-lg">HealthVault</span>
          </Link>
          <nav className="ml-auto flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1 py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              Find the Right Insurance Plan
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              It looks like you don't have a policy linked. Choose a plan below to get started.
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            {plans.map((plan) => (
                <Card key={plan.name} className="flex flex-col">
                    <CardHeader className="items-center">
                        {plan.icon}
                        <CardTitle className="text-2xl">{plan.name}</CardTitle>
                        <div className='text-center'>
                            <span className="text-4xl font-bold">{plan.price}</span>
                            <span className="text-sm text-muted-foreground">/year</span>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-1">
                         <ul className="space-y-3 text-sm">
                            {plan.features.map(feature => (
                                <li key={feature} className="flex items-center gap-2">
                                    <Check className="h-4 w-4 text-green-500" />
                                    <span className="text-muted-foreground">{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full" variant={plan.buttonVariant as any}>Choose Plan</Button>
                    </CardFooter>
                </Card>
            ))}
          </div>
        </div>
      </main>

       <footer className="py-6 border-t">
        <div className="container text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} HealthVault. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
