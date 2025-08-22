import { Card } from '@/components/ui/card';

export function Hero() {
  return (
    <section className="mb-12 text-center p-8 md:p-12 rounded-xl bg-card border relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10"></div>
        <div className="relative">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            The Future of Academic Credentials
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Securely issue, manage, and verify academic records on the blockchain.
            </p>
        </div>
    </section>
  );
}
