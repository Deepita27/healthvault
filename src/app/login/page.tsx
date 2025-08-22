'use client';

import { useEthers } from '@/hooks/use-ethers';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wallet, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function LoginPage() {
  const { connectWallet, account, loading, provider } = useEthers();
  const router = useRouter();

  useEffect(() => {
    if (account) {
      router.push('/dashboard');
    }
  }, [account, router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle>Welcome Back</CardTitle>
          <CardDescription>Connect your wallet to access your dashboard.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={connectWallet} disabled={loading || !provider} className="w-full">
            {loading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wallet className="mr-2 h-4 w-4" />
            )}
            {provider ? 'Connect Wallet' : 'MetaMask not found'}
          </Button>
          {account && (
             <div className="mt-4 p-3 rounded-md bg-secondary text-secondary-foreground text-sm truncate text-center">
                Connected: <span className="font-mono">{account}</span>
                <p className="mt-2">Redirecting you to the dashboard...</p>
             </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
