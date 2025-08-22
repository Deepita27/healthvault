'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { useEthers } from '@/hooks/use-ethers';
import { getContextAwareVerificationFeedback } from '@/ai/flows/context-aware-verification-feedback';
import { Loader2, ShieldCheck, ShieldX, CheckCircle, XCircle } from 'lucide-react';

const verifySchema = z.object({
  credentialHash: z.string().regex(/^0x[a-fA-F0-9]{64}$/, 'Must be a valid 64-character hash starting with 0x.'),
});

type VerifyForm = z.infer<typeof verifySchema>;

interface VerificationResult {
  isValid: boolean;
  issuerAddress?: string;
  isIssuerRegistered?: boolean;
  feedback?: string;
}

export function VerifierPortal() {
  const { toast } = useToast();
  const { verifyCredential, getIssuerStatus, loading: ethersLoading } = useEthers();
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<VerifyForm>({
    resolver: zodResolver(verifySchema),
    defaultValues: { credentialHash: '' },
  });

  const handleVerify = async (values: VerifyForm) => {
    setIsLoading(true);
    setVerificationResult(null);

    try {
      const issuerAddress = await verifyCredential(values.credentialHash);
      const isValid = issuerAddress !== '0x0000000000000000000000000000000000000000';
      
      if (!isValid) {
        setVerificationResult({ isValid: false, feedback: 'Credential is NOT verified. It does not exist on the blockchain.' });
        return;
      }

      const isIssuerRegistered = await getIssuerStatus(issuerAddress!);

      const aiFeedback = await getContextAwareVerificationFeedback({
        credentialHash: values.credentialHash,
        issuerAddress: issuerAddress!,
        isIssuerRegistered: isIssuerRegistered,
      });

      setVerificationResult({
        isValid: true,
        issuerAddress: issuerAddress!,
        isIssuerRegistered: isIssuerRegistered,
        feedback: aiFeedback.feedback,
      });

    } catch (error) {
      console.error('Verification failed:', error);
      toast({
        variant: 'destructive',
        title: 'Verification Error',
        description: 'An error occurred during verification. See console for details.',
      });
      setVerificationResult(null);
    } finally {
      setIsLoading(false);
    }
  };

  const totalLoading = isLoading || ethersLoading;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Verifier Portal</CardTitle>
        <CardDescription>Verify the authenticity of an academic credential using its hash.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleVerify)} className="space-y-6">
            <FormField
              control={form.control}
              name="credentialHash"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Credential Hash</FormLabel>
                  <FormControl>
                    <Input placeholder="0x..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={totalLoading}>
              {totalLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <ShieldCheck className="mr-2 h-4 w-4" />
              )}
              Verify Credential
            </Button>
          </form>
        </Form>
        
        {totalLoading && (
            <div className="mt-6 flex items-center justify-center text-muted-foreground">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                <p>Verifying on the blockchain...</p>
            </div>
        )}

        {verificationResult && !totalLoading && (
          <Alert className="mt-6" variant={verificationResult.isValid ? 'default' : 'destructive'}>
            {verificationResult.isValid ? (
              <CheckCircle className="h-4 w-4" />
            ) : (
              <XCircle className="h-4 w-4" />
            )}
            <AlertTitle>{verificationResult.isValid ? 'Verification Result: VALID' : 'Verification Result: INVALID'}</AlertTitle>
            <AlertDescription>
              <p className="font-semibold">{verificationResult.feedback}</p>
              {verificationResult.issuerAddress && (
                <p className="text-xs mt-2">
                  Issued by: <span className="font-mono">{verificationResult.issuerAddress}</span>
                </p>
              )}
              {verificationResult.isValid && (
                 <p className="text-xs mt-1">
                    Issuer Registered: {verificationResult.isIssuerRegistered ? 'Yes' : 'No'}
                 </p>
              )}
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
