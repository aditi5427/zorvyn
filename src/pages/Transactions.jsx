import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import TransactionFilters from "../components/transactions/TransactionFilters";
import TransactionTable from "../components/transactions/TransactionTable";
import TransactionModal from "../components/transactions/TransactionModal";
import EmptyState from "../components/ui/EmptyState";
import { applyFilters } from "../utils/calculations";

const PAGE_SIZE = 10;

const sortRows = (items, sort) => {
    const rows = [...items];

    rows.sort((a, b) => {
        const direction = sort.direction === "asc" ? 1 : -1;

        if (sort.key === "amount") {
            return (a.amount - b.amount) * direction;
        }

        if (sort.key === "date") {
            return (new Date(a.date) - new Date(b.date)) * direction;
        }

        return a[sort.key].localeCompare(b[sort.key]) * direction;
    });

    return rows;
};

const Transactions = ({
    transactions,
    filters,
    setFilter,
    clearFilters,
    role,
    addTransaction,
    editTransaction,
    deleteTransaction,
    exportCSV,
    exportJSON,
    addToast,
}) => {
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [sort, setSort] = useState({ key: "date", direction: "desc" });
    const [page, setPage] = useState(1);
    const [exportLoading, setExportLoading] = useState(false);

    const filtered = useMemo(
        () => applyFilters(transactions, filters),
        [transactions, filters],
    );
    const sorted = useMemo(() => sortRows(filtered, sort), [filtered, sort]);

    const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
    const paginated = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const handleSort = (key) => {
        setSort((state) => ({
            key,
            direction:
                state.key === key && state.direction === "asc" ? "desc" : "asc",
        }));
    };

    const handleDelete = (id) => {
        const confirmed = window.confirm("Delete this transaction?");
        if (!confirmed) return;

        deleteTransaction(id);
        addToast("Transaction deleted", "success");
    };

    const handleSubmit = (payload) => {
        if (editing) {
            editTransaction(editing.id, payload);
            addToast("Transaction updated", "success");
        } else {
            addTransaction(payload);
            addToast("Transaction added", "success");
        }
        setEditing(null);
    };

    const handleExport = async (kind) => {
        setExportLoading(true);
        await new Promise((resolve) => {
            window.setTimeout(resolve, 300);
        });

        if (kind === "csv") {
            exportCSV(filtered);
            addToast("CSV exported successfully", "success");
        } else {
            exportJSON(filtered);
            addToast("JSON exported successfully", "success");
        }

        setExportLoading(false);
    };

    return (
        <div className="space-y-4 animate-fade-in">
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                    Transactions
                </h3>
                {role === "admin" ? (
                    <button
                        type="button"
                        onClick={() => {
                            setEditing(null);
                            setModalOpen(true);
                        }}
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500"
                    >
                        <Plus size={14} />
                        Add Transaction
                    </button>
                ) : null}
            </div>

            <TransactionFilters
                filters={filters}
                onFilterChange={(k, v) => {
                    setFilter(k, v);
                    setPage(1);
                }}
                onClear={() => {
                    clearFilters();
                    setPage(1);
                }}
                isAdmin={role === "admin"}
                onExportCSV={() => handleExport("csv")}
                onExportJSON={() => handleExport("json")}
                exportLoading={exportLoading}
            />

            {sorted.length ? (
                <TransactionTable
                    rows={paginated}
                    sort={sort}
                    onSort={handleSort}
                    page={page}
                    totalPages={totalPages}
                    onPageChange={(next) =>
                        setPage(Math.max(1, Math.min(next, totalPages || 1)))
                    }
                    isAdmin={role === "admin"}
                    onEdit={(item) => {
                        setEditing(item);
                        setModalOpen(true);
                    }}
                    onDelete={handleDelete}
                />
            ) : (
                <EmptyState
                    title="No transactions match these filters"
                    message="Try adjusting your search, category, type, or month filter."
                    actionLabel="Clear Filters"
                    onAction={clearFilters}
                />
            )}

            <TransactionModal
                key={editing ? editing.id : "new-transaction"}
                open={modalOpen}
                editing={editing}
                onClose={() => {
                    setModalOpen(false);
                    setEditing(null);
                }}
                onSubmit={handleSubmit}
            />
        </div>
    );
};

export default Transactions;
