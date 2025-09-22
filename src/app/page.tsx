import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LifeBuoy, ShieldCheck, FileText, Bell } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const features = [
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Simplified Coverage',
      description: 'Easily view all treatments and services covered by your policy.',
    },
    {
      icon: <FileText className="h-8 w-8 text-primary" />,
      title: 'Real-Time Tracking',
      description: 'Track your claim status and remaining coverage limits in a simple dashboard.',
    },
    {
      icon: <Bell className="h-8 w-8 text-primary" />,
      title: 'Smart Notifications',
      description: 'Get instant alerts when your claim status changes—approved, rejected, or under review.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <LifeBuoy className="h-6 w-6 text-primary" />
            <span className="text-lg">InsureHealth</span>
          </Link>
          <nav className="ml-auto flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-20 md:py-32">
          <div className="container text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              Your Health Coverage,
              <br />
              <span className="text-primary">Simplified.</span>
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
              InsureHealth provides a clear, simple, and transparent way to track your insurance claims, view your coverage, and manage your health benefits.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/signup">Get Started</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/login">Access Your Portal</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/40">
            <div className="container">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold">Everything You Need in One Place</h2>
                    <p className="text-muted-foreground mt-2">Take control of your health insurance with powerful, easy-to-use features.</p>
                </div>
                 <div className="grid gap-8 md:grid-cols-3">
                    {features.map((feature) => (
                        <Card key={feature.title} className="bg-background/50">
                            <CardHeader className="flex flex-row items-center gap-4">
                                {feature.icon}
                                <CardTitle>{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{feature.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
      </main>

      <footer className="py-6 border-t">
        <div className="container text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} InsureHealth. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
