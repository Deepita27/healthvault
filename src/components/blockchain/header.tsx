import { GraduationCap } from 'lucide-react';

export function Header() {
  return (
    <header className="flex justify-center md:justify-start py-6 px-4 md:px-8">
      <div className="flex items-center space-x-3">
        <GraduationCap className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold">
          <span className="text-primary">BlockChain</span>
          <span className="text-foreground"> CredVerify</span>
        </h1>
      </div>
    </header>
  );
}
