import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  ClipboardClock,
  ClipboardCopy,
  ClipboardPaste,
  Hammer,
  Home,
  LogOut,
  User,
} from "lucide-react";
import { Link, useLocation } from "react-router";

const items = [
  {
    title: "Home",
    url: "admin",
    icon: Home,
  },
  {
    title: "Herramientas",
    url: "admin/tools",
    icon: Hammer,
  },
  {
    title: "Prestar",
    url: "admin/loans",
    icon: ClipboardPaste,
  },
  {
    title: "Devolver",
    url: "admin/return",
    icon: ClipboardCopy,
  },
  {
    title: "Historial",
    url: "admin/history",
    icon: ClipboardClock,
  },
  {
    title: "Usuarios",
    url: "admin/users",
    icon: User,
  },
];

export function AppSidebar() {
  const location = useLocation();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link to="/admin">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <Hammer className="size-5" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-medium">Tool Manager</span>
                  <span className="opacity-50">Gestion de herramientas</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className="overflow-x-hidden">
        <SidebarGroup>
          <SidebarGroupLabel>Opciones</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((i) => (
                <SidebarMenuItem key={i.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname.endsWith(i.url)}
                  >
                    <Link to={i.url}>
                      <i.icon />
                      <span>{i.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="flex justify-center" variant="outline">
              <LogOut />
              <span>Salir</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
