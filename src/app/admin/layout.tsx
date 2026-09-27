import React from "react";

import { SidebarProvider } from "@/components/ui/sidebar";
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
          {children}
        </main>
        <Toaster/>
      </SidebarProvider>
    </AdminDataProvider>
  );
}
