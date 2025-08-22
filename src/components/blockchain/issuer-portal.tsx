'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ethers } from 'ethers';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { useEthers } from '@/hooks/use-ethers';
import { Wallet, Loader2, UserPlus, FilePlus } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const issueCredentialSchema = z.object({
  studentName: z.string().min(1, 'Student name is required.'),
  degreeEarned: z.string().min(1, 'Degree is required.'),
  graduationDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Invalid date format.',
  }),
});

type IssueCredentialForm = z.infer<typeof issueCredentialSchema>;

export function IssuerPortal() {
  const { toast } = useToast();
  const { connectWallet, registerAsIssuer, issueCredential, account, loading, provider } = useEthers();

  const form = useForm<IssueCredentialForm>({
    resolver: zodResolver(issueCredentialSchema),
    defaultValues: {
      studentName: '',
      degreeEarned: '',
      graduationDate: '',
    },
  });

  const handleIssueCredential = async (values: IssueCredentialForm) => {
    const dataString = JSON.stringify({ 
      name: values.studentName, 
      degree: values.degreeEarned, 
      date: values.graduationDate 
    });
    
    // Note: ethers.utils.keccak256 is now ethers.keccak256 in v6
    // Note: ethers.utils.toUtf8Bytes is now ethers.toUtf8Bytes in v6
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
        form.reset();
      } catch (e) {
        console.error("Failed to save to local storage", e)
        toast({
          variant: 'destructive',
          title: 'Local Storage Error',
          description: 'Could not save credential locally. Your data may not appear in the Holder tab.'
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
              {provider ? 'Connect Wallet' : 'MetaMask not found'}
            </Button>
          )}
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold mb-2">Register</h3>
          <p className="text-sm text-muted-foreground mb-4">
            If this is your first time, register your address as a valid credential issuer.
          </p>
          <Button onClick={registerAsIssuer} disabled={loading || !account}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UserPlus className="mr-2 h-4 w-4" />}
            Register as Issuer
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
              <Button type="submit" className="w-full" disabled={loading || !account}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FilePlus className="mr-2 h-4 w-4" />}
                Issue Credential
              </Button>
            </form>
          </Form>
        </div>
      </CardContent>
    </Card>
  );
}
