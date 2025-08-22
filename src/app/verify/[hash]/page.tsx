'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useEthers } from '@/hooks/use-ethers';
import { Loader2, CheckCircle, XCircle, ShieldCheck } from 'lucide-react';

interface VerificationResult {
  isValid: boolean;
  issuerAddress?: string;
  isIssuerRegistered?: boolean;
}

export default function VerifyPage() {
  const params = useParams();
  const { hash } = params;
  const { verifyCredential, getIssuerStatus } = useEthers();
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const doVerify = async () => {
      if (typeof hash !== 'string' || !hash.startsWith('0x')) {
        setResult({ isValid: false });
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const issuerAddress = await verifyCredential(hash);
        const isValid = issuerAddress !== '0x0000000000000000000000000000000000000000';

        if (!isValid) {
          setResult({ isValid: false });
          return;
        }

        const isIssuerRegistered = await getIssuerStatus(issuerAddress!);
        setResult({
          isValid: true,
          issuerAddress,
          isIssuerRegistered,
        });

      } catch (error) {
        console.error("Verification failed:", error);
        setResult({ isValid: false });
      } finally {
        setLoading(false);
      }
    };

    doVerify();
  }, [hash, verifyCredential, getIssuerStatus]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
        <div className="flex items-center space-x-3 mb-8">
            <ShieldCheck className="h-10 w-10 text-primary" />
            <h1 className="text-4xl font-bold">
            <span className="text-primary">BlockChain</span>
            <span className="text-foreground"> CredVerify</span>
            </h1>
        </div>

      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center">Verification Status</CardTitle>
        </CardHeader>
        <CardContent>
          {loading && (
            <div className="flex flex-col items-center justify-center text-muted-foreground p-8">
              <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
              <p>Verifying credential on the blockchain...</p>
            </div>
          )}

          {!loading && result && (
            <Alert variant={result.isValid ? 'default' : 'destructive'} className="animate-in fade-in-50 duration-500">
               {result.isValid ? (
                    <CheckCircle className="h-6 w-6 text-green-500 animate-pulse" />
                ) : (
                    <XCircle className="h-6 w-6" />
                )}
              <AlertTitle className="text-lg font-bold">
                 {result.isValid ? 'Credential Verified!' : 'Verification Failed'}
              </AlertTitle>
              <AlertDescription className="mt-2 space-y-2">
                <p>
                    {result.isValid
                        ? 'This credential is valid and recorded on the blockchain.'
                        : 'This credential could not be verified. It may be invalid or expired.'
                    }
                </p>
                {result.issuerAddress && (
                  <div className="text-xs">
                    <p>Issued By: <span className="font-mono break-all">{result.issuerAddress}</span></p>
                    <p>Issuer Registered: {result.isIssuerRegistered ? <span className="text-green-400 font-semibold">Yes</span> : <span className="text-yellow-400 font-semibold">No</span>}</p>
                  </div>
                )}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
