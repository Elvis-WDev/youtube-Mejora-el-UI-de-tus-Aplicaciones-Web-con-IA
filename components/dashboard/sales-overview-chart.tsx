"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { MoreHorizontal } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const data = [
  { day: "Lun", efectivo: 1820, tarjeta: 2100 },
  { day: "Mar", efectivo: 2240, tarjeta: 2680 },
  { day: "Mié", efectivo: 1980, tarjeta: 2420 },
  { day: "Jue", efectivo: 2510, tarjeta: 3080 },
  { day: "Vie", efectivo: 3120, tarjeta: 3950 },
  { day: "Sáb", efectivo: 3940, tarjeta: 4620 },
  { day: "Dom", efectivo: 2280, tarjeta: 2860 },
];

const config = {
  efectivo: { label: "Efectivo", color: "var(--chart-1)" },
  tarjeta: { label: "Tarjeta", color: "var(--chart-2)" },
} satisfies ChartConfig;

export function SalesOverviewChart() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0">
        <div>
          <CardTitle>Resumen de ventas</CardTitle>
          <CardDescription>Efectivo vs tarjeta · últimos 7 días</CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <Select defaultValue="7d">
            <SelectTrigger className="h-8 w-[110px] text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">7 días</SelectItem>
              <SelectItem value="30d">30 días</SelectItem>
              <SelectItem value="90d">90 días</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="ghost"
            size="icon"
            className="size-7 rounded-full text-muted-foreground"
            aria-label="Más opciones"
          >
            <MoreHorizontal className="size-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="h-[280px] w-full">
          <BarChart data={data} barCategoryGap={18}>
            <CartesianGrid
              vertical={false}
              strokeDasharray="3 3"
              stroke="var(--border)"
            />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              fontSize={12}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              fontSize={12}
              tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`}
            />
            <ChartTooltip
              cursor={{ fill: "var(--muted)", opacity: 0.4 }}
              content={
                <ChartTooltipContent
                  formatter={(value) =>
                    `$${Number(value).toLocaleString("es-MX")}`
                  }
                />
              }
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar
              dataKey="efectivo"
              fill="var(--color-efectivo)"
              radius={[6, 6, 0, 0]}
              maxBarSize={28}
            />
            <Bar
              dataKey="tarjeta"
              fill="var(--color-tarjeta)"
              radius={[6, 6, 0, 0]}
              maxBarSize={28}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
