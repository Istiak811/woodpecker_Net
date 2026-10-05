"use client";

import React from "react";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { AdminDataProvider } from "@/components/admin/admin-data-provider";
import { Toaster } from "@/components/ui/sonner";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AdminDataProvider>
      <SidebarProvider>
        <AdminSidebar />
        <main className="flex min-h-screen min-w-0 flex-1 flex-col">
          <header className="flex h-14 items-center border-b px-4 md:hidden">
            <SidebarTrigger />
          </header>

          {children}
        </main>
        <Toaster />
      </SidebarProvider>
    </AdminDataProvider>
  );
}
