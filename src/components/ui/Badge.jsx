import { CATEGORY_COLOR_MAP } from "../../data/categories";

const Badge = ({ children, variant = "category" }) => {
    if (variant === "type-income") {
        return (
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                Income
            </span>
        );
    }

    if (variant === "type-expense") {
        return (
            <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
                Expense
            </span>
        );
    }

    const color = CATEGORY_COLOR_MAP[children] || CATEGORY_COLOR_MAP.Other;

    return (
        <span
            className="rounded-full px-3 py-1 text-xs font-semibold"
            style={{
                backgroundColor: `${color}20`,
                color,
            }}
        >
            {children}
        </span>
    );
};

export default Badge;
