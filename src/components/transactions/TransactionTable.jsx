import { ArrowDownUp, Pencil, Trash2 } from "lucide-react";
import Badge from "../ui/Badge";
import { formatCurrency, formatDate } from "../../utils/formatters";

const headCls =
    "px-3 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-300";

const SortButton = ({ label, active, direction, onClick }) => (
    <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center gap-1"
    >
        {label}
        <ArrowDownUp size={12} className={active ? "text-blue-600" : ""} />
        {active ? <span>{direction === "asc" ? "↑" : "↓"}</span> : null}
    </button>
);

const TransactionTable = ({
    rows,
    sort,
    onSort,
    page,
    totalPages,
    onPageChange,
    isAdmin,
    onEdit,
    onDelete,
}) => (
    <>
        <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:block">
            <table className="w-full border-collapse">
                <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800">
                        <th className={headCls}>
                            <SortButton
                                label="Date"
                                active={sort.key === "date"}
                                direction={sort.direction}
                                onClick={() => onSort("date")}
                            />
                        </th>
                        <th className={headCls}>
                            <SortButton
                                label="Description"
                                active={sort.key === "description"}
                                direction={sort.direction}
                                onClick={() => onSort("description")}
                            />
                        </th>
                        <th className={headCls}>Category</th>
                        <th className={headCls}>Type</th>
                        <th className={headCls}>
                            <SortButton
                                label="Amount"
                                active={sort.key === "amount"}
                                direction={sort.direction}
                                onClick={() => onSort("amount")}
                            />
                        </th>
                        {isAdmin ? <th className={headCls}>Actions</th> : null}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((item) => (
                        <tr
                            key={item.id}
                            className="border-b border-slate-100 transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/40"
                        >
                            <td className="px-3 py-3 text-sm text-slate-700 dark:text-slate-200">
                                {formatDate(item.date)}
                            </td>
                            <td className="px-3 py-3 text-sm font-medium text-slate-900 dark:text-slate-100">
                                {item.description}
                            </td>
                            <td className="px-3 py-3 text-sm">
                                <Badge>{item.category}</Badge>
                            </td>
                            <td className="px-3 py-3 text-sm">
                                <Badge
                                    variant={
                                        item.type === "income"
                                            ? "type-income"
                                            : "type-expense"
                                    }
                                >
                                    {item.type}
                                </Badge>
                            </td>
                            <td
                                className={`px-3 py-3 text-sm font-semibold ${item.type === "income" ? "text-emerald-600" : "text-rose-600"}`}
                            >
                                {item.type === "income" ? "+" : "-"}
                                {formatCurrency(item.amount)}
                            </td>
                            {isAdmin ? (
                                <td className="px-3 py-3 text-sm">
                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => onEdit(item)}
                                            className="rounded-lg border border-slate-300 p-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                                        >
                                            <Pencil size={14} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => onDelete(item.id)}
                                            className="rounded-lg border border-rose-200 p-2 text-rose-600 transition hover:bg-rose-50 dark:border-rose-800 dark:hover:bg-rose-800/30"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                </td>
                            ) : null}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        <div className="space-y-3 sm:hidden">
            {rows.map((item) => (
                <div
                    key={item.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                    <div className="flex items-start justify-between gap-3">
                        <div>
                            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                {item.description}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                {formatDate(item.date)}
                            </p>
                        </div>
                        <span
                            className={`text-sm font-semibold ${item.type === "income" ? "text-emerald-600" : "text-rose-600"}`}
                        >
                            {item.type === "income" ? "+" : "-"}
                            {formatCurrency(item.amount)}
                        </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                        <Badge>{item.category}</Badge>
                        <Badge
                            variant={
                                item.type === "income"
                                    ? "type-income"
                                    : "type-expense"
                            }
                        >
                            {item.type}
                        </Badge>
                    </div>
                    {isAdmin ? (
                        <div className="mt-3 flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => onEdit(item)}
                                className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
                            >
                                Edit
                            </button>
                            <button
                                type="button"
                                onClick={() => onDelete(item.id)}
                                className="flex-1 rounded-xl border border-rose-200 px-3 py-2 text-sm font-medium text-rose-600 dark:border-rose-800"
                            >
                                Delete
                            </button>
                        </div>
                    ) : null}
                </div>
            ))}
        </div>

        <div className="mt-4 flex items-center justify-between">
            <button
                type="button"
                onClick={() => onPageChange(page - 1)}
                disabled={page === 1}
                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
                Previous
            </button>
            <p className="text-sm text-slate-600 dark:text-slate-300">
                Page {page} of {totalPages || 1}
            </p>
            <button
                type="button"
                onClick={() => onPageChange(page + 1)}
                disabled={page === totalPages || totalPages === 0}
                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
                Next
            </button>
        </div>
    </>
);

export default TransactionTable;
