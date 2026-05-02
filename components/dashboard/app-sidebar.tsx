"use client";

import * as React from "react";
import {
  LayoutDashboard,
  ScanBarcode,
  Receipt,
  Package,
  Boxes,
  Users,
  Truck,
  BarChart3,
  Settings,
  Tags,
  ChevronRight,
  Wallet,
  Store,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

type NavItem = {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  badge?: string;
  hasChildren?: boolean;
  active?: boolean;
};

type NavGroup = {
  label: string;
  items: NavItem[];
};

const navGroups: NavGroup[] = [
  {
    label: "DASHBOARD",
    items: [
      { title: "Panel POS", icon: LayoutDashboard, href: "/", active: true },
      { title: "Reportes", icon: BarChart3, href: "/reports" },
    ],
  },
  {
    label: "VENTAS",
    items: [
      { title: "Nueva venta", icon: ScanBarcode, href: "/sale" },
      { title: "Tickets", icon: Receipt, href: "/tickets", badge: "12" },
      { title: "Cajas", icon: Wallet, href: "/cashboxes" },
    ],
  },
  {
    label: "INVENTARIO",
    items: [
      { title: "Productos", icon: Package, href: "/products", hasChildren: true },
      { title: "Categorías", icon: Tags, href: "/categories" },
      { title: "Stock", icon: Boxes, href: "/stock" },
      { title: "Proveedores", icon: Truck, href: "/suppliers" },
    ],
  },
  {
    label: "GESTIÓN",
    items: [
      { title: "Clientes", icon: Users, href: "/customers" },
      { title: "Sucursales", icon: Store, href: "/branches" },
    ],
  },
];

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <ScanBarcode className="size-5" />
          </div>
          <div className="flex flex-col leading-tight group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-semibold">POS Template</span>
            <span className="text-xs text-muted-foreground">Sucursal Centro</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {navGroups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70">
              {group.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      isActive={item.active}
                      tooltip={item.title}
                      className="data-[active=true]:bg-sidebar-foreground data-[active=true]:text-sidebar data-[active=true]:font-medium data-[active=true]:hover:bg-sidebar-foreground data-[active=true]:hover:text-sidebar"
                    >
                      <item.icon className="size-4" />
                      <span>{item.title}</span>
                      {item.hasChildren && (
                        <ChevronRight className="ml-auto size-4 opacity-60" />
                      )}
                    </SidebarMenuButton>
                    {item.badge && (
                      <SidebarMenuBadge className="bg-primary/15 text-primary">
                        {item.badge}
                      </SidebarMenuBadge>
                    )}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Ajustes" size="lg">
              <Settings className="size-4" />
              <span>Ajustes</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" tooltip="María González">
              <Avatar className="size-7">
                <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                  MG
                </AvatarFallback>
              </Avatar>
              <div className="flex min-w-0 flex-col leading-tight">
                <span className="truncate text-sm font-medium">María González</span>
                <span className="truncate text-xs text-muted-foreground">
                  Cajera · Caja 02
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
