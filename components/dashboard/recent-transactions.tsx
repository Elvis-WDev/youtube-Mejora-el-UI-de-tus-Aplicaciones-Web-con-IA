import { MoreHorizontal, Banknote, CreditCard, Smartphone } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

type PaymentMethod = "Efectivo" | "Tarjeta" | "Transferencia";

const transactions: Array<{
  id: string;
  customer: string;
  items: number;
  method: PaymentMethod;
  total: number;
  status: "Pagado" | "Reembolso";
  time: string;
}> = [
  {
    id: "#TKT-9821",
    customer: "Cliente mostrador",
    items: 7,
    method: "Tarjeta",
    total: 842.5,
    status: "Pagado",
    time: "Hace 2 min",
  },
  {
    id: "#TKT-9820",
    customer: "Roberto Salinas",
    items: 3,
    method: "Efectivo",
    total: 215.0,
    status: "Pagado",
    time: "Hace 6 min",
  },
  {
    id: "#TKT-9819",
    customer: "Cliente mostrador",
    items: 12,
    method: "Tarjeta",
    total: 1284.9,
    status: "Pagado",
    time: "Hace 11 min",
  },
  {
    id: "#TKT-9818",
    customer: "Lucía Mendoza",
    items: 1,
    method: "Transferencia",
    total: 480.0,
    status: "Reembolso",
    time: "Hace 18 min",
  },
  {
    id: "#TKT-9817",
    customer: "Cliente mostrador",
    items: 5,
    method: "Efectivo",
    total: 376.4,
    status: "Pagado",
    time: "Hace 24 min",
  },
];

const methodIcon: Record<PaymentMethod, React.ComponentType<{ className?: string }>> = {
  Efectivo: Banknote,
  Tarjeta: CreditCard,
  Transferencia: Smartphone,
};

export function RecentTransactions() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div>
          <CardTitle>Transacciones recientes</CardTitle>
          <CardDescription>Últimos tickets emitidos</CardDescription>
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
      <CardContent className="px-0">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="pl-6">Ticket</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead className="text-center">Items</TableHead>
              <TableHead>Método</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="pr-6 text-right">Hora</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((tx) => {
              const Icon = methodIcon[tx.method];
              return (
                <TableRow key={tx.id} className="border-border">
                  <TableCell className="pl-6 font-mono text-xs font-medium">
                    {tx.id}
                  </TableCell>
                  <TableCell className="text-sm">{tx.customer}</TableCell>
                  <TableCell className="text-center text-sm tabular-nums text-muted-foreground">
                    {tx.items}
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex items-center gap-2 text-sm">
                      <Icon className="size-3.5 text-muted-foreground" />
                      {tx.method}
                    </span>
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm font-medium tabular-nums">
                    ${tx.total.toLocaleString("es-MX", {
                      minimumFractionDigits: 2,
                    })}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn(
                        "h-5 rounded-full text-[10px] font-medium",
                        tx.status === "Pagado"
                          ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/20"
                          : "bg-rose-500/15 text-rose-500 border-rose-500/20"
                      )}
                    >
                      {tx.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="pr-6 text-right text-xs text-muted-foreground">
                    {tx.time}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
