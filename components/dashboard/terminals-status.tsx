import { MoreHorizontal } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type TerminalStatus = "Activa" | "Pausada" | "Cerrada";

type Terminal = {
  id: string;
  name: string;
  cashier: string;
  status: TerminalStatus;
  sales: number;
  target: number;
  tickets: number;
};

const terminals: Terminal[] = [
  {
    id: "T01",
    name: "Caja 01",
    cashier: "María González",
    status: "Activa",
    sales: 18420,
    target: 25000,
    tickets: 87,
  },
  {
    id: "T02",
    name: "Caja 02",
    cashier: "Luis Hernández",
    status: "Activa",
    sales: 22150,
    target: 25000,
    tickets: 102,
  },
  {
    id: "T03",
    name: "Caja 03",
    cashier: "Ana Ramírez",
    status: "Pausada",
    sales: 9840,
    target: 25000,
    tickets: 41,
  },
  {
    id: "T04",
    name: "Caja Express",
    cashier: "Sin asignar",
    status: "Cerrada",
    sales: 0,
    target: 15000,
    tickets: 0,
  },
];

const statusStyles: Record<TerminalStatus, string> = {
  Activa: "bg-emerald-500/15 text-emerald-500 border-emerald-500/20",
  Pausada: "bg-amber-500/15 text-amber-500 border-amber-500/20",
  Cerrada: "bg-rose-500/15 text-rose-500 border-rose-500/20",
};

export function TerminalsStatus() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div>
          <CardTitle>Cajas y terminales</CardTitle>
          <CardDescription>Estado en tiempo real</CardDescription>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="size-7 rounded-full text-muted-foreground"
          aria-label="Más opciones"
        >
          <MoreHorizontal className="size-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {terminals.map((t) => {
          const pct = t.target > 0 ? (t.sales / t.target) * 100 : 0;
          return (
            <div
              key={t.id}
              className="rounded-lg border border-border bg-card/50 p-3"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{t.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {t.cashier}
                  </span>
                </div>
                <Badge
                  variant="outline"
                  className={cn(
                    "h-6 rounded-full font-medium",
                    statusStyles[t.status]
                  )}
                >
                  <span
                    className={cn(
                      "mr-1.5 size-1.5 rounded-full",
                      t.status === "Activa" && "bg-emerald-500 animate-pulse",
                      t.status === "Pausada" && "bg-amber-500",
                      t.status === "Cerrada" && "bg-rose-500"
                    )}
                  />
                  {t.status}
                </Badge>
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-2 text-xs">
                <span className="font-mono text-sm font-medium tabular-nums text-foreground">
                  ${t.sales.toLocaleString("es-MX")}
                </span>
                <span className="text-muted-foreground tabular-nums">
                  {t.tickets} tickets · {pct.toFixed(0)}% meta
                </span>
              </div>
              <Progress value={pct} className="mt-2 h-1.5" />
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
