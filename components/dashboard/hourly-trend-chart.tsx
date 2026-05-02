"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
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
  { hour: "08", tickets: 12 },
  { hour: "09", tickets: 28 },
  { hour: "10", tickets: 36 },
  { hour: "11", tickets: 42 },
  { hour: "12", tickets: 68 },
  { hour: "13", tickets: 84 },
  { hour: "14", tickets: 76 },
  { hour: "15", tickets: 54 },
  { hour: "16", tickets: 48 },
  { hour: "17", tickets: 62 },
  { hour: "18", tickets: 81 },
  { hour: "19", tickets: 95 },
  { hour: "20", tickets: 72 },
  { hour: "21", tickets: 41 },
];

const config = {
  tickets: { label: "Tickets", color: "var(--primary)" },
} satisfies ChartConfig;

export function HourlyTrendChart() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div>
          <CardTitle>Tendencia de tickets</CardTitle>
          <CardDescription>Ventas por hora · hoy</CardDescription>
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
      <CardContent>
        <ChartContainer config={config} className="h-[220px] w-full">
          <AreaChart
            data={data}
            margin={{ left: 0, right: 8, top: 8, bottom: 0 }}
          >
            <defs>
              <linearGradient id="ticketsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-tickets)"
                  stopOpacity={0.45}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-tickets)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              vertical={false}
              strokeDasharray="3 3"
              stroke="var(--border)"
            />
            <XAxis
              dataKey="hour"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              fontSize={12}
              tickFormatter={(h) => `${h}h`}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              fontSize={12}
            />
            <ChartTooltip
              cursor={{
                stroke: "var(--color-tickets)",
                strokeWidth: 1,
                strokeDasharray: "4 4",
              }}
              content={
                <ChartTooltipContent
                  labelFormatter={(label) => `${label}:00 hrs`}
                />
              }
            />
            <Area
              dataKey="tickets"
              type="monotone"
              stroke="var(--color-tickets)"
              strokeWidth={2.5}
              fill="url(#ticketsGradient)"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
