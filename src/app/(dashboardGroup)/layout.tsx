import { Navbar } from "@/components/shared/navbar";
import { getMe } from "@/service/getMe";
import React from "react";
import DashboardSidebar from "./_components/DashboardSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

const DashboardLayout =async ({ children }: { children: React.ReactNode }) => {
  const user = await getMe();
  return (
    <div>
      <Navbar user={user}></Navbar>
      <SidebarProvider>
        <div className="flex flex-1">
          <DashboardSidebar  user={user}/>
          <main className="mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {children}
          </main>
        </div>
      </SidebarProvider>
    </div>
  );
};

export default DashboardLayout;
