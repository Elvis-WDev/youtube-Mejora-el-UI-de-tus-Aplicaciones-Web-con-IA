"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import * as React from "react";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="rounded-full"
      aria-label="Cambiar tema"
    >
      <Sun className="size-4 scale-100 dark:scale-0 dark:-rotate-90 transition-all" />
      <Moon className="absolute size-4 scale-0 dark:scale-100 dark:rotate-0 -rotate-90 transition-all" />
    </Button>
  );
}
