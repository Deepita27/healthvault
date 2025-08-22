'use client';

import { useEthers } from '@/hooks/use-ethers';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Wallet } from 'lucide-react';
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
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle>Welcome Back</CardTitle>
          <CardDescription>Connect your wallet to sign in to your dashboard.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={connectWallet} disabled={loading || !provider} className="w-full">
            {loading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wallet className="mr-2 h-4 w-4" />
            )}
            {loading && !account && 'Connecting...'}
            {loading && account && 'Redirecting...'}
            {!loading && !account && (provider ? 'Connect Wallet' : 'MetaMask Not Found')}
            {!loading && account && 'Connected'}
          </Button>
          {!provider && !loading && (
             <p className="mt-4 text-center text-sm text-destructive">
                MetaMask is not installed. Please install it to continue.
             </p>
          )}
          {account && (
            <div className="mt-4 p-3 rounded-md bg-secondary text-secondary-foreground text-sm truncate">
              Connected: <span className="font-mono">{account}</span>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
