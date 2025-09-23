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
import { ShieldQuestion } from 'lucide-react';
import { useEffect } from 'react';
import { useAuth } from '@/contexts/firebase-auth-provider';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

const FormSchema = z.object({
  answer: z.string().min(1, {
    message: 'Please provide an answer.',
  }),
});

export default function SecurityQuestionPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, loading, setVerified } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'You must be logged in to answer the security question.',
      });
      router.push('/login');
    }
  }, [user, loading, router, toast]);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      answer: '',
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    if (!user) return;
    try {
      const userDocRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists()) {
        const userData = userDoc.data();
        if (data.answer.toLowerCase() === userData.securityAnswer) {
          setVerified(true);
          toast({
            title: 'Verification Successful',
            description: 'Welcome to your HealthVault dashboard.',
          });
          router.push('/dashboard');
        } else {
          toast({
            variant: 'destructive',
            title: 'Incorrect Answer',
            description: 'The answer to your security question is incorrect. Please try again.',
          });
          form.reset();
        }
      } else {
        throw new Error("Could not find user data.");
      }
    } catch (error: any) {
       toast({
        variant: 'destructive',
        title: 'Verification Failed',
        description: error.message,
      });
    }
  }

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
           <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary">
            <ShieldQuestion className="h-8 w-8 text-primary-foreground" />
          </div>
          <CardTitle className="text-2xl">Security Verification</CardTitle>
          <CardDescription>
            To finish logging in, please answer your security question.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="answer"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What was the name of your first pet?</FormLabel>
                    <FormControl>
                      <Input placeholder="Your answer" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">
                Verify and Log In
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
