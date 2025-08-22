'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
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
import { UserCheck, FileText, ShieldCheck, GraduationCap, QrCode, LogOut } from 'lucide-react';
import { useEthers } from '@/hooks/use-ethers';
import { Button } from '@/components/ui/button';

const issuerMenuItems = [
  { href: '/dashboard/issuer', label: 'Issuer', icon: UserCheck },
  { href: '/dashboard/qr', label: 'QR Generator', icon: QrCode },
];

const holderMenuItems = [
    { href: '/dashboard/holder', label: 'Holder', icon: FileText },
    { href: '/dashboard/qr', label: 'QR Generator', icon: QrCode },
];

const verifierItem = { href: '/dashboard/verifier', label: 'Verifier', icon: ShieldCheck };


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { account, disconnectWallet, isIssuer } = useEthers();

  useEffect(() => {
    if (!account) {
      router.push('/login');
    }
  }, [account, router]);

  const menuItems = isIssuer ? issuerMenuItems : holderMenuItems;

  if (!account) {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <p>Loading...</p>
        </div>
    );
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
              {[...menuItems, verifierItem].map((item) => (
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
             <Button variant="ghost" className="w-full justify-start" onClick={disconnectWallet}>
                <LogOut className="mr-2 h-4 w-4" />
                <span className="group-data-[collapsible=icon]:hidden">Logout</span>
            </Button>
           </div>
        </Sidebar>
        <SidebarInset>
            <div className="p-4 md:p-8 w-full">
                <div className="md:hidden mb-4 flex justify-between items-center">
                    <SidebarTrigger/>
                    <Button variant="ghost" size="icon" onClick={disconnectWallet}>
                        <LogOut />
                    </Button>
                </div>
                {children}
            </div>
        </SidebarInset>
      </div>
  );
}
