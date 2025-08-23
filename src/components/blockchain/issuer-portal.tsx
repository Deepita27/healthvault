
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ethers } from 'ethers';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { useEthers } from '@/hooks/use-ethers';
import { generateCredentialEmail } from '@/ai/flows/credential-issued-email';
import { Wallet, Loader2, UserPlus, FilePlus } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const issueCredentialSchema = z.object({
  studentName: z.string().min(1, 'Student name is required.'),
  degreeEarned: z.string().min(1, 'Degree is required.'),
  graduationDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Invalid date format.',
  }),
  studentEmail: z.string().email('Invalid email address.'),
});

type IssueCredentialForm = z.infer<typeof issueCredentialSchema>;

export function IssuerPortal() {
  const { toast } = useToast();
  const { connectWallet, registerAsIssuer, issueCredential, account, loading, provider, isIssuer } = useEthers();

  const form = useForm<IssueCredentialForm>({
    resolver: zodResolver(issueCredentialSchema),
    defaultValues: {
      studentName: '',
      degreeEarned: '',
      graduationDate: '',
      studentEmail: '',
    },
  });

  const handleIssueCredential = async (values: IssueCredentialForm) => {
    const dataString = JSON.stringify({ 
      name: values.studentName, 
      degree: values.degreeEarned, 
      date: values.graduationDate 
    });
    
    const credentialHash = ethers.keccak256(ethers.toUtf8Bytes(dataString));

    const success = await issueCredential(credentialHash);

    if (success) {
      try {
        const credentials = JSON.parse(localStorage.getItem('credentials') || '[]');
        credentials.push({
          hash: credentialHash,
          name: values.studentName,
          degree: values.degreeEarned,
          date: values.graduationDate,
        });
        localStorage.setItem('credentials', JSON.stringify(credentials));
        
        console.log(`Simulating email to ${values.studentEmail}`);
        const emailResponse = await generateCredentialEmail({
            studentName: values.studentName,
            degree: values.degreeEarned,
            credentialHash: credentialHash
        });

        console.log('--- GENERATED EMAIL START ---');
        console.log(`To: ${values.studentEmail}`);
        console.log(`Subject: Your New Digital Credential!`);
        console.log(emailResponse.emailBody);
        console.log('--- GENERATED EMAIL END ---');

        toast({
            title: 'Email "Sent"',
            description: 'Generated email content has been logged to the console.'
        });

        form.reset();
      } catch (e) {
        console.error("Failed to save to local storage or generate email", e)
        toast({
          variant: 'destructive',
          title: 'Local Storage/Email Error',
          description: 'Could not save credential locally or generate email. Your data may not appear in the Holder tab.'
        })
      }
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Issuer Portal</CardTitle>
        <CardDescription>
          Connect your wallet, register as an issuer, and issue new credentials.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          {account ? (
            <div className="p-3 rounded-md bg-secondary text-secondary-foreground text-sm truncate">
              Connected: <span className="font-mono">{account}</span>
            </div>
          ) : (
            <Button onClick={connectWallet} disabled={loading || !provider}>
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wallet className="mr-2 h-4 w-4" />
              )}
              {loading ? 'Connecting...' : (provider ? 'Connect Wallet' : 'MetaMask Not Found')}
            </Button>
          )}
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold mb-2">Register as Issuer</h3>
          <p className="text-sm text-muted-foreground mb-4">
            If this is your first time, register your address as a valid credential issuer. This is a one-time action.
          </p>
          <Button onClick={registerAsIssuer} disabled={loading || !account || isIssuer}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UserPlus className="mr-2 h-4 w-4" />}
            {isIssuer ? 'Already Registered' : 'Register as Issuer'}
          </Button>
        </div>

        <Separator />
        
        <div>
          <h3 className="text-lg font-semibold mb-4">Issue New Credential</h3>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleIssueCredential)} className="space-y-6">
              <FormField
                control={form.control}
                name="studentName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Student Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Jane Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="studentEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Student Email</FormLabel>
                    <FormControl>
                      <Input placeholder="student@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="degreeEarned"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Degree Earned</FormLabel>
                    <FormControl>
                      <Input placeholder="B.S. in Computer Science" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="graduationDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Graduation Date</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={loading || !account || !isIssuer}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FilePlus className="mr-2 h-4 w-4" />}
                Issue Credential & Send Email
              </Button>
               {!isIssuer && account && <p className="text-sm text-center text-yellow-500 mt-2">You must be a registered issuer to issue credentials.</p>}
            </form>
          </Form>
        </div>
      </CardContent>
    </Card>
  );
}
