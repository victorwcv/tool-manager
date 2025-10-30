import { AppSidebar } from "@/components/AppSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Outlet } from "react-router";

export const AdminLayout: React.FC = () => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex-1">
        <div className="h-16 px-4 w-full border-b flex items-center sticky top-0 bg-background">
          <SidebarTrigger />
        </div>
        <div className="p-4 container mx-auto">
          <Outlet />
        </div>
      </main>
    </SidebarProvider>
  );
};
