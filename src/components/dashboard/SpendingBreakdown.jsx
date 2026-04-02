import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import Card from "../ui/Card";
import EmptyState from "../ui/EmptyState";
import { CATEGORY_COLOR_MAP } from "../../data/categories";
import { formatCurrency } from "../../utils/formatters";

const SpendingBreakdown = ({ data, onCategorySelect, selectedCategory }) => {
    if (!data.length) {
        return (
            <Card>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    Spending Breakdown
                </h3>
                <div className="mt-4">
                    <EmptyState
                        title="No spending data"
                        message="Expense categories will appear when you add transactions."
                    />
                </div>
            </Card>
        );
    }

    return (
        <Card>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Spending Breakdown
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
                Click a category to filter transactions
            </p>
            <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={50}
                            outerRadius={85}
                            paddingAngle={2}
                            onClick={(entry) => onCategorySelect(entry.name)}
                        >
                            {data.map((entry) => (
                                <Cell
                                    key={entry.name}
                                    fill={
                                        CATEGORY_COLOR_MAP[entry.name] ||
                                        CATEGORY_COLOR_MAP.Other
                                    }
                                />
                            ))}
                        </Pie>
                        <Tooltip formatter={(value) => formatCurrency(value)} />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
                {data.map((item) => {
                    const active = selectedCategory === item.name;
                    const color =
                        CATEGORY_COLOR_MAP[item.name] ||
                        CATEGORY_COLOR_MAP.Other;

                    return (
                        <button
                            key={item.name}
                            type="button"
                            className={`rounded-xl border px-2 py-1 text-left transition ${
                                active
                                    ? "border-slate-900 dark:border-slate-100"
                                    : "border-slate-200 hover:border-slate-400 dark:border-slate-700 dark:hover:border-slate-500"
                            }`}
                            onClick={() =>
                                onCategorySelect(active ? "All" : item.name)
                            }
                        >
                            <span
                                className="block font-semibold"
                                style={{ color }}
                            >
                                {item.name}
                            </span>
                            <span className="text-slate-500 dark:text-slate-400">
                                {formatCurrency(item.value)}
                            </span>
                        </button>
                    );
                })}
            </div>
        </Card>
    );
};

export default SpendingBreakdown;
