# POS Template AI

Plantilla de un sistema **POS (Point of Sale)** construida con **Next.js 16**, **React 19**, **Tailwind CSS v4** y **shadcn/ui**. Incluye un dashboard operativo completo (KPIs, gráficos, estado de cajas y transacciones recientes) listo para extenderse hacia ventas, inventario y gestión.

> Proyecto del video de YouTube **"Mejora el UI de tus Aplicaciones Web con IA"**.

---

## Stack

| Capa | Tecnología |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router · Turbopack) |
| UI | [React 19](https://react.dev/) |
| Estilos | [Tailwind CSS v4](https://tailwindcss.com/) con tokens en `oklch` |
| Componentes | [shadcn/ui](https://ui.shadcn.com/) sobre [Base UI](https://base-ui.com/) |
| Iconos | [lucide-react](https://lucide.dev/) |
| Gráficos | [Recharts](https://recharts.org/) (vía `components/ui/chart`) |
| Tema oscuro | [next-themes](https://github.com/pacocoursey/next-themes) |
| Notificaciones | [Sonner](https://sonner.emilkowal.ski/) |
| Lenguaje | TypeScript 5 |
| Gestor | [Bun](https://bun.sh/) |

---

## Estructura

```
app/
  layout.tsx            # Providers (theme, tooltip, toaster) + fuentes Geist
  page.tsx              # Dashboard POS (composición principal)
  globals.css           # Tema con variables oklch + escala de shadows
components/
  theme-provider.tsx    # Wrapper de next-themes
  dashboard/
    app-sidebar.tsx           # Navegación lateral (Dashboard / Ventas / Inventario / Gestión)
    app-header.tsx            # Top bar con búsqueda ⌘K y acciones
    theme-toggle.tsx          # Switch claro/oscuro
    kpi-card.tsx              # Tarjeta de KPI con trend +/-
    sales-overview-chart.tsx  # Bar chart Efectivo vs Tarjeta
    category-donut-chart.tsx  # Donut chart de ventas por categoría
    hourly-trend-chart.tsx    # Área con gradiente · tickets por hora
    terminals-status.tsx      # Estado de cajas con progreso vs meta
    recent-transactions.tsx   # Tabla de últimos tickets
    settings-fab.tsx          # FAB de personalización (tema + acentos)
  ui/                   # Componentes generados por shadcn/ui
hooks/
  use-mobile.ts
lib/
  utils.ts              # cn() helper
```

---

## Empezar

> **Requisito:** [Bun](https://bun.sh/) instalado. El proyecto está configurado para usar Bun como gestor de paquetes y runner.

```bash
# Instalar dependencias
bun install

# Levantar el servidor de desarrollo (Turbopack)
bun run dev

# Abrir
# http://localhost:3000
```

### Otros scripts

```bash
bun run build   # build de producción
bun run start   # servir el build
bun run lint    # ESLint (next/core-web-vitals)
```

---

## Tema

El tema vive en [`app/globals.css`](app/globals.css) y usa la sintaxis nativa de Tailwind v4 (`@theme inline` + `@custom-variant dark`). Los tokens están en formato **oklch** y soportan modo claro y oscuro.

- **Primary:** violeta `oklch(0.5043 0.2795 272.9407)`
- **Tipografía:** Geist (sans) · Geist Mono (mono) · Georgia (serif)
- **Radius base:** `0.5rem`
- **Shadows:** escala completa `--shadow-2xs` → `--shadow-2xl`

El toggle de tema está en el header (sol/luna) y también en el FAB de personalización (esquina inferior derecha).

---

## Componentes shadcn/ui instalados

`button`, `input`, `card`, `table`, `dialog`, `select`, `badge`, `label`, `field`, `sonner`, `dropdown-menu`, `separator`, `tabs`, `sheet`, `chart`, `avatar`, `tooltip`, `scroll-area`, `progress`, `sidebar`, `skeleton`.

Para añadir más:

```bash
bunx --bun shadcn@latest add <componente>
```

---

## Roadmap del template

- [x] Dashboard operativo (KPIs, charts, cajas, transacciones)
- [ ] Pantalla **Nueva venta** (lector de código de barras + carrito)
- [ ] Gestión de **productos** y **categorías** (CRUD)
- [ ] Reportes con filtros por rango y sucursal
- [ ] Cierres de caja
- [ ] Multi-sucursal y permisos por rol
- [ ] Persistencia (Postgres + Drizzle/Prisma) y autenticación

---

## Licencia

MIT
