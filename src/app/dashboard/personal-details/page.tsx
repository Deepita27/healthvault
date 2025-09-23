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
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { UserCircle } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

const FormSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: 'Full name must be at least 2 characters.' }),
  dob: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: 'Please enter a valid date.',
    }),
  address: z
    .string()
    .min(10, { message: 'Please enter a complete address.' }),
  phone: z
    .string()
    .regex(/^\d{10}$/, { message: 'Please enter a valid 10-digit phone number.' }),
});

export default function PersonalDetailsPage() {
  const router = useRouter();
  const { toast } = useToast();

  const defaultValues = JSON.parse(localStorage.getItem('user') || '{}');

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      fullName: defaultValues.fullName || '',
      dob: defaultValues.dob || '',
      address: defaultValues.address || '',
      phone: defaultValues.phone || '',
    },
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    try {
      const storedUser = localStorage.getItem('user');
      const storedUsers = localStorage.getItem('users');

      if (storedUser && storedUsers) {
        const currentUser = JSON.parse(storedUser);
        const allUsers = JSON.parse(storedUsers);

        // Update current user session data
        const updatedCurrentUser = {
          ...currentUser,
          ...data,
          personalDetailsComplete: true,
        };
        localStorage.setItem('user', JSON.stringify(updatedCurrentUser));

        // Update the user's record in the 'users' database
        if (allUsers[currentUser.email]) {
          allUsers[currentUser.email] = updatedCurrentUser;
          localStorage.setItem('users', JSON.stringify(allUsers));
        }

        toast({
          title: 'Details Saved',
          description: 'Your personal information has been updated successfully.',
        });
        router.push('/dashboard');
      } else {
        throw new Error('User not found. Please log in again.');
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Could not save your details. Please try again.',
      });
    }
  }

  return (
    <div className="flex min-h-screen items-start justify-center pt-8">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <div className="flex items-center gap-4">
            <UserCircle className="h-8 w-8" />
            <div>
              <CardTitle>Personal Details</CardTitle>
              <CardDescription>
                Please fill out your information. This is required for your
                insurance records.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Jane Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="dob"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date of Birth</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input placeholder="9876543210" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Address</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="123 Health St, Wellness City, 110001"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full">
                Save and Continue to Dashboard
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
