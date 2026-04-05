# Finlens — Finance Dashboard

A clean, minimal, and fully interactive personal finance dashboard built with **React 18**, **Vite**, and vanilla CSS. No UI library dependencies — every component is hand-crafted.

---

## Quick Start

```bash
# Clone / unzip the project
cd finlens

# Install dependencies
npm install

# Start dev server
npm run dev
# → http://localhost:5173

# Production build
npm run build
npm run preview
```

> **Node.js 18+** required.

---

## Project Structure

```
finlens/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx                    # App entry point
    ├── App.jsx                     # Root layout shell
    ├── index.css                   # Global styles + CSS variables (light/dark)
    │
    ├── context/
    │   └── AppContext.jsx          # Global state (useReducer + Context)
    │
    ├── data/
    │   └── mockData.js             # Seed transactions + category definitions
    │
    ├── hooks/
    │   └── useFinanceData.js       # useDashboardStats, useFilteredTransactions
    │
    ├── utils/
    │   └── helpers.js              # Formatting, date, aggregation, export utils
    │
    └── components/
        ├── Layout/
        │   ├── Sidebar.jsx         # Desktop sidebar + role switcher
        │   ├── Topbar.jsx          # Desktop top bar + period selector + export
        │   └── MobileNav.jsx       # Mobile top bar + bottom navigation
        │
        ├── Dashboard/
        │   ├── index.jsx           # Dashboard page (composes sub-components)
        │   ├── SummaryCards.jsx    # Balance / Income / Expense stat cards
        │   ├── TrendChart.jsx      # Canvas line chart (income vs expenses over time)
        │   └── SpendingBreakdown.jsx # Canvas donut chart + category bar list
        │
        ├── Transactions/
        │   ├── index.jsx           # Transactions page shell
        │   ├── TransactionFilters.jsx # Search, type, category, sort controls
        │   ├── TransactionTable.jsx   # Sortable table with edit/delete (admin only)
        │   └── TransactionModal.jsx   # Add / Edit modal with validation
        │
        ├── Insights/
        │   └── index.jsx           # Insights page: top category, savings rate,
        │                           #   monthly comparison, smart observations
        │
        └── UI/
            ├── Icons.jsx           # SVG icon components
            └── Toast.jsx           # Toast notification system (Context + component)
```

---

## Features

### Dashboard Overview
- **3 Summary Cards** — Total Balance, Total Income, Total Expenses with period-over-period % change
- **Balance Trend Chart** — Canvas-drawn multi-line chart (income vs expenses month by month)
- **Spending Breakdown** — Canvas donut chart by category + ranked bar list
- **Period Selector** — 4M / 6M / 12M — updates all charts and cards simultaneously

### Transactions
- Full sortable table: Date, Description, Category, Amount, Type
- **Live search** across description and category
- **Type filter** — All / Income / Expense
- **Category filter** — per category dropdown
- **Multi-column sort** — click table headers or use the sort dropdown
- **Add / Edit / Delete** — guarded by RBAC (Admin only)
- **Form validation** — required fields, positive amounts, date validation

### Role-Based UI (RBAC)
Simulated on the frontend via a role selector in the sidebar:

| Feature | Admin | Viewer |
|---|---|---|
| View dashboard | ✅ | ✅ |
| View transactions | ✅ | ✅ |
| View insights | ✅ | ✅ |
| Add transaction | ✅ | ❌ |
| Edit transaction | ✅ | ❌ |
| Delete transaction | ✅ | ❌ |

Role is persisted in `localStorage` across page refreshes.

### Insights
- **Top Spending Category** with percentage share
- **Savings Rate** with smart thresholds (30%+ excellent, 20%+ healthy, <10% warning)
- **Monthly Net Balance** grid — surplus vs deficit per month
- **Expense Breakdown** — bar chart of top 6 categories
- **Smart Observations** — dynamic text callouts based on actual data patterns

### Dark / Light Mode
- Toggled via sidebar or topbar button
- Full CSS variable system — every color adapts seamlessly
- Persisted in `localStorage`

### Data Persistence
- All transactions stored in `localStorage`
- Seeded with 45+ realistic INR transactions on first load
- Role, theme, and preferences persisted automatically

### Export
- **Export JSON** — full transaction dataset with metadata
- **Export CSV** — spreadsheet-ready transaction list

---

## State Management

Global state is managed with **React's built-in `useReducer` + Context API** — no external state library needed.

```
AppContext (useReducer)
│
├── transactions[]     — full dataset (CRUD via dispatch)
├── role               — "admin" | "viewer"
├── theme              — "dark" | "light"
├── period             — 4 | 6 | 12 (months)
├── activeSection      — "dashboard" | "transactions" | "insights"
└── filters            — { search, type, category, sortBy }
```

Derived data (stats, filtered lists) is computed in custom hooks using `useMemo` — no redundant state.

---

## Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| > 1100px | Full sidebar + 3-column cards + 2-column charts |
| 900–1100px | Full sidebar + 3-column cards + stacked charts |
| 600–900px | Hidden sidebar (hamburger) + 2-column cards + mobile bottom nav |
| < 600px | 1-column cards + compact controls |
| < 420px | Tighter padding, single-column modal form |

---

## Design Decisions

- **No UI library** — all components hand-crafted to keep the bundle tiny and the design truly custom
- **Canvas charts** — native `<canvas>` API (no Chart.js) keeps dependencies at zero and allows full theme-aware redraws
- **CSS custom properties** — light/dark mode is a single `data-theme` attribute swap on `<html>`; no JS class toggling
- **Fraunces + DM Mono + Outfit** — serif display for headings creates editorial contrast against the monospace number font; Outfit for clean body text
- **Staggered animations** — `animation-delay` per card creates a cascade effect on page load without a library
- **`useReducer` over Redux** — the app state is simple enough that Context + useReducer is the right tool; avoids unnecessary boilerplate

---

## Assumptions

- Currency is INR (₹); all amounts are whole rupees
- The period filter (4M / 6M / 12M) affects cards, charts, and insights; the transactions table has its own independent filters
- "Viewer" role is enforced client-side only — no backend auth
- Seed data is generated once on first load if `localStorage` is empty
