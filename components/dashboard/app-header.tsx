"use client";

import {
  Search,
  Bell,
  MessageSquare,
  Languages,
  ShoppingCart,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/dashboard/theme-toggle";

function IconButton({
  children,
  count,
  label,
}: {
  children: React.ReactNode;
  count?: number;
  label: string;
}) {
  return (
    <Button
      variant="ghost"
      size="icon"
      className="relative rounded-full"
      aria-label={label}
    >
      {children}
      {count !== undefined && count > 0 && (
        <span className="absolute top-1 right-1 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] font-semibold leading-none text-destructive-foreground">
          {count > 9 ? "9+" : count}
        </span>
      )}
    </Button>
  );
}

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <SidebarTrigger className="-ml-2" />
      <Separator orientation="vertical" className="h-6" />

      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar producto, ticket o cliente..."
          className="h-9 rounded-full border-input bg-muted/50 pl-9 pr-16 focus-visible:bg-background"
        />
        <kbd className="pointer-events-none absolute right-2 top-1/2 hidden h-5 -translate-y-1/2 items-center gap-1 rounded border border-border bg-muted px-1.5 text-[10px] font-medium text-muted-foreground sm:inline-flex">
          ⌘K
        </kbd>
      </div>

      <div className="ml-auto flex items-center gap-1">
        <IconButton label="Idioma">
          <Languages className="size-4" />
        </IconButton>
        <ThemeToggle />
        <IconButton label="Carrito" count={3}>
          <ShoppingCart className="size-4" />
        </IconButton>
        <IconButton label="Notificaciones" count={5}>
          <Bell className="size-4" />
        </IconButton>
        <IconButton label="Mensajes" count={2}>
          <MessageSquare className="size-4" />
        </IconButton>
        <Separator orientation="vertical" className="mx-2 h-6" />
        <button className="relative" aria-label="Mi perfil">
          <Avatar className="size-9">
            <AvatarFallback className="bg-primary text-primary-foreground text-xs font-medium">
              MG
            </AvatarFallback>
          </Avatar>
          <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-emerald-500 ring-2 ring-background" />
        </button>
      </div>
    </header>
  );
}
