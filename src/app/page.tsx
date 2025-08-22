import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
        <div className="flex items-center space-x-3 mb-8">
            <GraduationCap className="h-12 w-12 text-primary" />
            <h1 className="text-5xl font-bold">
            <span className="text-primary">BlockChain</span>
            <span className="text-foreground"> CredVerify</span>
            </h1>
        </div>

        <Card className="w-full max-w-lg text-center shadow-2xl animate-in fade-in-50 duration-1000">
            <CardHeader>
                <CardTitle className="text-3xl">Welcome to CredVerify</CardTitle>
                <CardDescription className="text-lg text-muted-foreground pt-2">
                    Securely issue, manage, and verify academic records on the blockchain.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p>
                    Built on a decentralized network, CredVerify ensures that academic credentials are tamper-proof, instantly verifiable, and owned by the student.
                </p>
            </CardContent>
            <CardFooter className="flex justify-center">
                <Link href="/login">
                    <Button size="lg">
                        <ShieldCheck className="mr-2 h-5 w-5"/>
                        Get Started
                    </Button>
                </Link>
            </CardFooter>
        </Card>
    </div>
  );
}
