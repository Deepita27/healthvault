'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { LifeBuoy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

const FormSchema = z
  .object({
    email: z.string().email({
      message: 'Please enter a valid email address.',
    }),
    password: z.string().min(8, {
      message: 'Password must be at least 8 characters.',
    }),
    confirmPassword: z.string(),
    securityAnswer: z.string().min(2, {
      message: 'Security answer must be at least 2 characters.',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

// Function to generate random dummy data for a new user
const generateDummyData = (email: string) => {
  const randomId = Math.floor(Math.random() * 1000);
  const planTier = ['Gold', 'Silver', 'Bronze'][Math.floor(Math.random() * 3)];
  const premium = { Gold: 41500, Silver: 12450, Bronze: 4150 }[planTier];

  return {
    email: email,
    personalDetailsComplete: false,
    memberSince: `January 1, ${new Date().getFullYear() - Math.floor(Math.random() * 3)}`,
    policyDetails: {
      provider: 'ProHealth Assurance Inc.',
      policyNumber: `POL-${789000 + randomId}`,
      planName: `${planTier} Tier Family Plan`,
      coveragePeriod: `January 1, 2024 - December 31, 2024`,
      premium: `₹${premium.toLocaleString('en-IN')} Annually`,
      deductible: `₹${(premium / 2).toLocaleString('en-IN')} per family`,
      outOfPocketMax: `₹${(premium * 1.5).toLocaleString('en-IN')} per family`,
    },
    coveredServices: [
      'Inpatient Hospitalization (Up to ₹8,30,000)',
      'Outpatient Specialist Visits (90% covered after deductible)',
      'Emergency Room Services',
      'Prescription Drugs (Tiered copay)',
      'Preventive Care (100% covered)',
      'Dental & Vision (Basic coverage included)',
      'Maternity Care',
    ],
    claimsData: [
      { id: `CLM-${101 + randomId}`, service: 'Annual Check-up', date: '2023-10-26', amount: 12500, status: 'Approved' },
      { id: `CLM-${102 + randomId}`, service: 'Dental Cleaning', date: '2023-11-05', amount: 6250, status: 'Approved' },
      { id: `CLM-${103 + randomId}`, service: 'MRI Scan', date: '2023-11-10', amount: 66000, status: 'Under Review' },
      { id: `CLM-${104 + randomId}`, service: 'Prescription Refill', date: '2023-11-12', amount: 4150, status: 'Approved' },
      { id: `CLM-${105 + randomId}`, service: 'Chiropractor Visit', date: '2023-11-15', amount: 10000, status: 'Rejected' },
    ],
    coverageData: [
      { name: 'Hospitalization', used: 332000, total: 830000, description: 'Covers inpatient care, surgery, and hospital stays.' },
      { name: 'Dental Care', used: 41500, total: 166000, description: 'Includes routine check-ups, cleanings, and major procedures.' },
      { name: 'Vision Care', used: 12450, total: 41500, description: 'For eye exams, glasses, and contact lenses.' },
    ],
     dashboardCoverageData: [
      { name: 'Hospitalization', used: 332000, total: 830000, fill: 'var(--color-hospitalization)' },
      { name: 'Dental', used: 41500, total: 166000, fill: 'var(--color-dental)' },
      { name: 'Vision', used: 12450, total: 41500, fill: 'var(--color-vision)' },
      { name: 'Specialist', used: 99600, total: 249000, fill: 'var(--color-specialist)' },
    ],
  };
};

export default function SignUpPage() {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
      securityAnswer: '',
    },
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    const storedUsers = localStorage.getItem('users');
    const users = storedUsers ? JSON.parse(storedUsers) : {};

    if (users[data.email]) {
      toast({
        variant: 'destructive',
        title: 'User Already Exists',
        description: 'An account with this email already exists. Please log in.',
      });
      return;
    }

    const newUser = {
      ...generateDummyData(data.email),
      password: data.password,
      securityAnswer: data.securityAnswer.toLowerCase(),
    };

    users[data.email] = newUser;
    localStorage.setItem('users', JSON.stringify(users));

    toast({
      title: 'Account Created!',
      description: 'You can now log in with your email and password.',
    });
    router.push('/login');
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary">
            <LifeBuoy className="h-8 w-8 text-primary-foreground" />
          </div>
          <CardTitle className="text-2xl">Create Your Account</CardTitle>
          <CardDescription>
            Get started with HealthVault in just a few steps.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input placeholder="you@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="********"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirm Password</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="********"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="securityAnswer"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Security Question</FormLabel>
                    <p className="text-sm text-muted-foreground">
                      What was the name of your first pet?
                    </p>
                    <FormControl>
                      <Input placeholder="Your answer" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">
                Create Account
              </Button>
            </form>
          </Form>
        </CardContent>
        <CardFooter className="text-center text-sm text-muted-foreground justify-center">
          <p>
            Already have an account?{' '}
            <Link href="/login" className="text-primary hover:underline">
              Log In
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
