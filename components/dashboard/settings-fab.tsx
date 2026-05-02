"use client";

import * as React from "react";
import { Settings, Sun, Moon, Monitor, Check } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const themeOptions = [
  { value: "light" as const, label: "Claro", icon: Sun },
  { value: "dark" as const, label: "Oscuro", icon: Moon },
  { value: "system" as const, label: "Sistema", icon: Monitor },
];

export function SettingsFab() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  return (
    <Sheet>
      <SheetTrigger
        render={(triggerProps) => (
          <Button
            {...triggerProps}
            size="icon"
            className="fixed bottom-6 right-6 z-40 size-12 rounded-full shadow-lg"
            aria-label="Personalizar tema"
          >
            <Settings className="size-5 animate-[spin_8s_linear_infinite]" />
          </Button>
        )}
      />
      <SheetContent side="right" className="w-80 sm:w-90">
        <SheetHeader className="text-left">
          <SheetTitle>Personalización</SheetTitle>
          <SheetDescription>
            Ajusta la apariencia del panel POS.
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6 px-4">
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Tema
            </h4>
            <div className="grid grid-cols-3 gap-2">
              {themeOptions.map((opt) => {
                const active = mounted && theme === opt.value;
                return (
                  <button
                    key={opt.value}
                    onClick={() => setTheme(opt.value)}
                    className={cn(
                      "relative flex flex-col items-center gap-2 rounded-lg border border-border bg-card p-3 text-xs transition-colors hover:border-primary/40",
                      active && "border-primary ring-2 ring-primary/20"
                    )}
                  >
                    <opt.icon className="size-5" />
                    {opt.label}
                    {active && (
                      <Check className="absolute top-1.5 right-1.5 size-3 text-primary" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Acento
            </h4>
            <div className="flex gap-2">
              {[
                "var(--primary)",
                "oklch(0.65 0.21 145)",
                "oklch(0.7 0.18 35)",
                "oklch(0.62 0.22 350)",
                "oklch(0.55 0.16 220)",
              ].map((color) => (
                <button
                  key={color}
                  className="size-8 rounded-full border-2 border-border transition-transform hover:scale-110"
                  style={{ background: color }}
                  aria-label="Color de acento"
                />
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Próximamente · cambia el color primario en tiempo real.
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
