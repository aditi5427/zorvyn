import {
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import Card from "../ui/Card";
import EmptyState from "../ui/EmptyState";
import { formatCurrency } from "../../utils/formatters";

const MonthlyComparison = ({ data, darkMode }) => {
    if (!data.length) {
        return (
            <Card>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    Monthly Comparison
                </h3>
                <div className="mt-4">
                    <EmptyState
                        title="No monthly data"
                        message="Add transactions to unlock month-over-month comparisons."
                    />
                </div>
            </Card>
        );
    }

    return (
        <Card>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Monthly Comparison
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
                Income vs expenses for each month
            </p>
            <div className="mt-4 h-72">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <CartesianGrid
                            strokeDasharray="4 4"
                            stroke={darkMode ? "#334155" : "#E2E8F0"}
                        />
                        <XAxis
                            dataKey="month"
                            stroke={darkMode ? "#CBD5E1" : "#475569"}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis
                            stroke={darkMode ? "#CBD5E1" : "#475569"}
                            tickFormatter={(value) =>
                                `$${Math.round(value / 1000)}k`
                            }
                            tickLine={false}
                            axisLine={false}
                        />
                        <Tooltip
                            formatter={(value) => formatCurrency(value)}
                            labelFormatter={(label, items) => {
                                const row = items?.[0]?.payload;
                                return `${row?.monthLabel || label} | Net ${formatCurrency(row?.net || 0)}`;
                            }}
                            contentStyle={{
                                borderRadius: "12px",
                                border: `1px solid ${darkMode ? "#334155" : "#E2E8F0"}`,
                                backgroundColor: darkMode
                                    ? "#0F172A"
                                    : "#FFFFFF",
                            }}
                        />
                        <Bar
                            dataKey="income"
                            fill="#2563EB"
                            radius={[6, 6, 0, 0]}
                        />
                        <Bar
                            dataKey="expense"
                            fill="#DC2626"
                            radius={[6, 6, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
};

export default MonthlyComparison;
