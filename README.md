# Finance Dashboard

A modern, responsive single-page finance dashboard built with React + Vite + Tailwind CSS. It includes role-based UI behavior, chart-driven insights, transaction management, dark mode, and local persistence using Zustand.

## Screenshots

- Dashboard overview: _add screenshot here_
- Transactions management: _add screenshot here_
- Insights analytics: _add screenshot here_

## Setup

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Start development server:

```bash
npm run dev
```

4. Build production bundle:

```bash
npm run build
```

## Features

- 📊 Dashboard Overview with KPI cards, cumulative balance trend, and spending breakdown.
- 🧾 Transactions section with search, category/type/month filtering, sorting, pagination, and responsive table/card layouts.
- ✍️ Admin-only CRUD controls for transactions (Add, Edit, Delete).
- 📈 Insights page with auto-generated intelligence cards and monthly/category chart trends.
- 🌗 Full dark mode with persistent preference and chart-aware styling.
- 🔔 Toast notifications for role switch, CRUD actions, and export actions.
- 💾 Local persistence for transactions, role, and theme using Zustand `persist` middleware.
- 📁 Export filtered transactions to CSV and JSON.

## Role-Based UI

- Viewer:
    - Read-only access to all data.
    - Add/Edit/Delete and export controls are hidden.
    - Role badge appears in gray.
- Admin:
    - Full transaction CRUD.
    - CSV/JSON export controls visible.
    - Role badge appears in blue.

Role can be switched instantly from the header dropdown. A toast confirms the mode change.

## State Management

Zustand powers global state in `src/store/useFinanceStore.js`.

State includes:

- `transactions`
- `role`
- `filters`
- `darkMode`
- `toasts`

Actions include:

- `addTransaction`, `editTransaction`, `deleteTransaction`
- `setRole`, `setFilter`, `clearFilters`, `toggleDark`
- `exportCSV`, `exportJSON`
- `addToast`, `removeToast`

Persistence is configured via `zustand/middleware` (`persist`, `createJSONStorage`) and stored in localStorage.

## Tech Stack

| Layer    | Tools           |
| -------- | --------------- |
| Frontend | React 18, Vite  |
| Styling  | Tailwind CSS    |
| Charts   | Recharts        |
| State    | Zustand         |
| Routing  | React Router v6 |
| Dates    | date-fns        |
| Icons    | lucide-react    |

## Folder Structure

```text
src/
	components/
		layout/      Sidebar.jsx, Header.jsx, MobileNav.jsx
		ui/          Card.jsx, Badge.jsx, Modal.jsx, Toast.jsx, Skeleton.jsx, EmptyState.jsx
		dashboard/   SummaryCards.jsx, BalanceTrend.jsx, SpendingBreakdown.jsx
		transactions/ TransactionTable.jsx, TransactionFilters.jsx, TransactionModal.jsx
		insights/    InsightCards.jsx, MonthlyComparison.jsx, CategoryTrend.jsx
	data/          mockData.js, categories.js
	store/         useFinanceStore.js
	utils/         formatters.js, calculations.js, exportUtils.js
	pages/         Dashboard.jsx, Transactions.jsx, Insights.jsx
	App.jsx
	main.jsx
```
