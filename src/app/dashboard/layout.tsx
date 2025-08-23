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
import { UserCheck, FileText, ShieldCheck, GraduationCap, QrCode, LogOut, Wallet, Loader2 } from 'lucide-react';
import { useEthers } from '@/hooks/use-ethers';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const allMenuItems = [
  { href: '/dashboard/issuer', label: 'Issuer', icon: UserCheck, role: 'issuer' },
  { href: '/dashboard/holder', label: 'Holder', icon: FileText, role: 'any' },
  { href: '/dashboard/verifier', label: 'Verifier', icon: ShieldCheck, role: 'any' },
  { href: '/dashboard/qr', label: 'QR Generator', icon: QrCode, role: 'any' },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { isIssuer, disconnectWallet, account, connectWallet, provider, loading } = useEthers();

  const handleLogout = () => {
    disconnectWallet();
  }

  const menuItems = allMenuItems.filter(item => {
    if (item.role === 'any') return true;
    if (isIssuer && item.role === 'issuer') return true;
    // Show issuer tab even if not registered, they can register from there
    if (!isIssuer && item.href === '/dashboard/issuer') return true;
    return false;
  })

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
              {account && (
                <Button variant="ghost" className="w-full justify-start" onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span className="group-data-[collapsible=icon]:hidden">Logout</span>
                </Button>
              )}
            </div>
        </Sidebar>
        <SidebarInset>
            <div className="p-4 md:p-8 w-full">
                <div className="md:hidden mb-4">
                    <SidebarTrigger/>
                </div>
                {!account ? (
                   <div className="flex items-center justify-center h-[calc(100vh-10rem)]">
                        <Card className="w-full max-w-md">
                            <CardHeader>
                                <CardTitle>Welcome to CredVerify</CardTitle>
                                <CardDescription>Connect your wallet to manage and verify blockchain credentials.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button onClick={connectWallet} disabled={loading || !provider} className="w-full">
                                    {loading ? (
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    ) : (
                                        <Wallet className="mr-2 h-4 w-4" />
                                    )}
                                    {loading ? 'Connecting...' : (provider ? 'Connect Wallet' : 'MetaMask Not Found')}
                                </Button>
                            </CardContent>
                        </Card>
                   </div>
                ) : (
                    children
                )}
            </div>
        </SidebarInset>
      </div>
  );
}
