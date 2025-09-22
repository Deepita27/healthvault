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
import { useEffect, useState } from 'react';

const FormSchema = z.object({
  answer: z.string().min(1, {
    message: 'Please provide an answer.',
  }),
});

export default function SecurityQuestionPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState('');

  useEffect(() => {
    const storedEmail = localStorage.getItem('emailForVerification');
    if (!storedEmail) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Session expired. Please start the login process again.',
      });
      router.push('/login');
    } else {
      setEmail(storedEmail);
    }
  }, [router, toast]);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      answer: '',
    },
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    const storedAnswer = localStorage.getItem(`user_${email}_security_answer`);
    
    // Case-insensitive comparison for better UX
    if (storedAnswer && data.answer.toLowerCase() === storedAnswer.toLowerCase()) {
      localStorage.setItem('authenticated', 'true');
      localStorage.setItem('user_email', email); // Save email for display
      localStorage.removeItem('emailForVerification'); // Clean up session item
      
      toast({
        title: 'Login Successful',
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
