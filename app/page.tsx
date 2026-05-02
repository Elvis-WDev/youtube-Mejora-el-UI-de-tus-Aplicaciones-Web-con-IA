import {
  DollarSign,
  Receipt,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard/app-sidebar";
import { AppHeader } from "@/components/dashboard/app-header";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { SalesOverviewChart } from "@/components/dashboard/sales-overview-chart";
import { CategoryDonutChart } from "@/components/dashboard/category-donut-chart";
import { HourlyTrendChart } from "@/components/dashboard/hourly-trend-chart";
import { TerminalsStatus } from "@/components/dashboard/terminals-status";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import { SettingsFab } from "@/components/dashboard/settings-fab";

export default function DashboardPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-muted/30">
        <AppHeader />

        <main className="flex-1 space-y-6 p-6 lg:p-8">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-semibold tracking-tight">
              Panel POS
            </h1>
            <p className="text-sm text-muted-foreground">
              Resumen operativo · Sucursal Centro · Hoy 1 may, 2026
            </p>
          </div>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard
              title="Ventas hoy"
              value="$48,720"
              delta={12.4}
              hint="vs ayer"
              icon={DollarSign}
              accent="primary"
            />
            <KpiCard
              title="Tickets emitidos"
              value="312"
              delta={8.1}
              hint="vs ayer"
              icon={Receipt}
              accent="emerald"
            />
            <KpiCard
              title="Ticket promedio"
              value="$156.15"
              delta={3.9}
              hint="vs ayer"
              icon={TrendingUp}
              accent="amber"
            />
            <KpiCard
              title="Productos vendidos"
              value="1,284"
              delta={-2.3}
              hint="vs ayer"
              icon={ShoppingBag}
              accent="rose"
            />
          </section>

          <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <SalesOverviewChart />
            </div>
            <CategoryDonutChart />
          </section>

          <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <HourlyTrendChart />
            </div>
            <TerminalsStatus />
          </section>

          <section>
            <RecentTransactions />
          </section>
        </main>

        <SettingsFab />
      </SidebarInset>
    </SidebarProvider>
  );
}
