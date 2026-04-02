import { SearchX } from "lucide-react";

const EmptyState = ({
    title = "No transactions found",
    message = "Try adjusting your filters to see more results.",
    actionLabel,
    onAction,
}) => (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
            <SearchX className="text-slate-500" />
        </div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {title}
        </h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {message}
        </p>
        {actionLabel ? (
            <button
                className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300"
                onClick={onAction}
                type="button"
            >
                {actionLabel}
            </button>
        ) : null}
    </div>
);

export default EmptyState;
