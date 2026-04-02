import { Download, FileJson, RotateCcw } from "lucide-react";
import { CATEGORIES } from "../../data/categories";

const TransactionFilters = ({
    filters,
    onFilterChange,
    onClear,
    isAdmin,
    onExportCSV,
    onExportJSON,
    exportLoading,
}) => (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-5">
            <input
                type="text"
                value={filters.search}
                onChange={(e) => onFilterChange("search", e.target.value)}
                placeholder="Search description"
                className="rounded-xl border border-slate-300 bg-transparent px-3 py-2 text-sm text-slate-800 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:text-slate-100"
            />

            <select
                value={filters.category}
                onChange={(e) => onFilterChange("category", e.target.value)}
                className="rounded-xl border border-slate-300 bg-transparent px-3 py-2 text-sm text-slate-800 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:text-slate-100"
            >
                <option value="All">All Categories</option>
                {CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                        {category}
                    </option>
                ))}
            </select>

            <select
                value={filters.type}
                onChange={(e) => onFilterChange("type", e.target.value)}
                className="rounded-xl border border-slate-300 bg-transparent px-3 py-2 text-sm text-slate-800 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:text-slate-100"
            >
                <option value="All">All Types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
            </select>

            <input
                type="month"
                value={filters.dateRange === "All" ? "" : filters.dateRange}
                onChange={(e) =>
                    onFilterChange("dateRange", e.target.value || "All")
                }
                className="rounded-xl border border-slate-300 bg-transparent px-3 py-2 text-sm text-slate-800 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:text-slate-100"
            />

            <button
                type="button"
                onClick={onClear}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
                <RotateCcw size={14} />
                Clear Filters
            </button>
        </div>

        {isAdmin ? (
            <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                    type="button"
                    disabled={exportLoading}
                    onClick={onExportCSV}
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300"
                >
                    <Download size={14} />
                    {exportLoading ? "Exporting..." : "Export CSV"}
                </button>
                <button
                    type="button"
                    disabled={exportLoading}
                    onClick={onExportJSON}
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-70"
                >
                    <FileJson size={14} />
                    {exportLoading ? "Exporting..." : "Export JSON"}
                </button>
            </div>
        ) : null}
    </div>
);

export default TransactionFilters;
