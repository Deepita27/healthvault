'use client';

import { useState } from 'react';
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
import { Header } from '@/components/blockchain/header';
import { UserCheck, FileText, ShieldCheck, GraduationCap, QrCode } from 'lucide-react';

const menuItems = [
  { href: '/dashboard/issuer', label: 'Issuer', icon: UserCheck },
  { href: '/dashboard/holder', label: 'Holder', icon: FileText },
  { href: '/dashboard/verifier', label: 'Verifier', icon: ShieldCheck },
  { href: '/dashboard/qr', label: 'QR Generator', icon: QrCode },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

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
