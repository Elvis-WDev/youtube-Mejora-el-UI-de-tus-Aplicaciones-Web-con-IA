"use client";

import * as React from "react";
import { Label, Pie, PieChart } from "recharts";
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
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const data = [
  { name: "Bebidas", value: 4820, fill: "var(--color-bebidas)" },
  { name: "Snacks", value: 3210, fill: "var(--color-snacks)" },
  { name: "Abarrotes", value: 5670, fill: "var(--color-abarrotes)" },
  { name: "Lácteos", value: 2140, fill: "var(--color-lacteos)" },
  { name: "Otros", value: 1180, fill: "var(--color-otros)" },
];

const config = {
  value: { label: "Ventas" },
  bebidas: { label: "Bebidas", color: "var(--chart-1)" },
  snacks: { label: "Snacks", color: "var(--chart-2)" },
  abarrotes: { label: "Abarrotes", color: "var(--chart-3)" },
  lacteos: { label: "Lácteos", color: "var(--chart-4)" },
  otros: { label: "Otros", color: "var(--chart-5)" },
} satisfies ChartConfig;

export function CategoryDonutChart() {
  const total = React.useMemo(
    () => data.reduce((acc, d) => acc + d.value, 0),
    []
  );

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div>
          <CardTitle>Ventas por categoría</CardTitle>
          <CardDescription>Distribución del día</CardDescription>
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
      <CardContent className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <ChartContainer
          config={config}
          className="mx-auto aspect-square h-[220px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  hideLabel
                  formatter={(value, name) => (
                    <span className="flex w-full items-center justify-between gap-3">
                      <span className="text-muted-foreground capitalize">
                        {name}
                      </span>
                      <span className="font-mono font-medium tabular-nums">
                        ${Number(value).toLocaleString("es-MX")}
                      </span>
                    </span>
                  )}
                />
              }
            />
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              outerRadius={90}
              strokeWidth={3}
              stroke="var(--card)"
            >
              <Label
                content={({ viewBox }) => {
                  if (!viewBox || !("cx" in viewBox)) return null;
                  return (
                    <text
                      x={viewBox.cx}
                      y={viewBox.cy}
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      <tspan
                        x={viewBox.cx}
                        y={viewBox.cy}
                        className="fill-foreground text-2xl font-semibold tabular-nums"
                      >
                        ${(total / 1000).toFixed(1)}k
                      </tspan>
                      <tspan
                        x={viewBox.cx}
                        y={(viewBox.cy ?? 0) + 18}
                        className="fill-muted-foreground text-xs"
                      >
                        Total
                      </tspan>
                    </text>
                  );
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>

        <ul className="flex flex-1 flex-col gap-2.5 text-sm">
          {data.map((entry) => {
            const pct = ((entry.value / total) * 100).toFixed(1);
            return (
              <li
                key={entry.name}
                className="flex items-center justify-between gap-3"
              >
                <span className="flex items-center gap-2">
                  <span
                    className="size-3 rounded-sm"
                    style={{ background: entry.fill }}
                  />
                  <span className="text-foreground/90">{entry.name}</span>
                </span>
                <span className="font-medium tabular-nums text-muted-foreground">
                  {pct}%
                </span>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
