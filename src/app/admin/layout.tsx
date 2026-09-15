import React from "react";

import { SidebarProvider } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/layout/admin-sidebar";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider>
      <AdminSidebar />

      <main className="flex min-h-screen min-w-0 flex-1 flex-col">
        {children}
      </main>
    </SidebarProvider>
  );
}