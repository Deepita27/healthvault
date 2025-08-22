import { Header } from '@/components/blockchain/header';
import { Hero } from '@/components/blockchain/hero';
import { IssuerPortal } from '@/components/blockchain/issuer-portal';
import { HolderPortal } from '@/components/blockchain/holder-portal';
import { VerifierPortal } from '@/components/blockchain/verifier-portal';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ShieldCheck, FileText, UserCheck } from 'lucide-react';

export default function Home() {
  return (
    <div className="container mx-auto max-w-5xl p-4 md:p-8">
      <Header />
      <main>
        <Hero />
        <Tabs defaultValue="issuer" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-card border">
            <TabsTrigger value="issuer">
              <UserCheck className="mr-2 h-4 w-4" />
              Issuer
            </TabsTrigger>
            <TabsTrigger value="holder">
              <FileText className="mr-2 h-4 w-4" />
              Holder
            </TabsTrigger>
            <TabsTrigger value="verifier">
              <ShieldCheck className="mr-2 h-4 w-4" />
              Verifier
            </TabsTrigger>
          </TabsList>
          <TabsContent value="issuer">
            <IssuerPortal />
          </TabsContent>
          <TabsContent value="holder">
            <HolderPortal />
          </TabsContent>
          <TabsContent value="verifier">
            <VerifierPortal />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
