'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { UserCheck, FileText, ShieldCheck, GraduationCap, QrCode } from 'lucide-react';
import { useEthers } from '@/hooks/use-ethers';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';

const allMenuItems = [
  { href: '/dashboard/issuer', label: 'Issuer', icon: UserCheck, role: 'issuer' },
  { href: '/dashboard/holder', label: 'Holder', icon: FileText, role: 'any' }, // Changed role to 'any'
  { href: '/dashboard/verifier', label: 'Verifier', icon: ShieldCheck, role: 'any' },
  { href: '/dashboard/qr', label: 'QR Generator', icon: QrCode, role: 'any' },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { account, loading, isIssuer, disconnectWallet } = useEthers();

  useEffect(() => {
    if (!loading && !account) {
      router.push('/login');
    }
  }, [account, loading, router]);
  
  const handleLogout = () => {
    disconnectWallet();
    router.push('/');
  }

  const menuItems = allMenuItems.filter(item => {
    if (item.role === 'any') return true;
    if (isIssuer && item.role === 'issuer') return true;
    // Holder is now 'any' so it won't be filtered here
    return false;
  })

  if (loading || !account) {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <p>Loading...</p>
        </div>
    )
  }

  return (
      <div className="flex min-h-screen">
        <Sidebar side="left" collapsible="icon">
          <SidebarHeader>
             <div className="flex items-center space-x-2 p-2">
                <GraduationCap className="h-8 w-8 text-primary" />
                <h1 className="text-xl font-bold text-foreground whitespace-nowrap group-data-[collapsible=icon]:hidden">
                    CredVerify
                </h1>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <Link href={item.href}>
                    <SidebarMenuButton
                      isActive={pathname === item.href}
                      tooltip={item.label}
                    >
                      <item.icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
           <div className="p-2 mt-auto">
              <Button variant="ghost" className="w-full justify-start" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span className="group-data-[collapsible=icon]:hidden">Logout</span>
              </Button>
            </div>
        </Sidebar>
        <SidebarInset>
            <div className="p-4 md:p-8 w-full">
                <div className="md:hidden mb-4">
                    <SidebarTrigger/>
                </div>
                {children}
            </div>
        </SidebarInset>
      </div>
  );
}
