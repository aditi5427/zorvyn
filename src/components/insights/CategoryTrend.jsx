import { useMemo, useState } from "react";
import {
    CartesianGrid,
    Legend,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import Card from "../ui/Card";
import EmptyState from "../ui/EmptyState";
import { CATEGORY_COLOR_MAP } from "../../data/categories";
import { formatCurrency } from "../../utils/formatters";

const CategoryTrend = ({ data, categories, darkMode }) => {
    const [hidden, setHidden] = useState([]);

    const activeCategories = useMemo(
        () => categories.filter((category) => !hidden.includes(category)),
        [categories, hidden],
    );

    if (!data.length || !categories.length) {
        return (
            <Card>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    Category Trend
                </h3>
                <div className="mt-4">
                    <EmptyState
                        title="No category trend data"
                        message="Trends appear after collecting spending categories."
                    />
                </div>
            </Card>
        );
    }

    return (
        <Card>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Category Trend
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
                Top 3 spending categories across months
            </p>
            <div className="mt-4 h-72">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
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
                            tickFormatter={(value) => `$${Math.round(value)}`}
                            tickLine={false}
                            axisLine={false}
                        />
                        <Tooltip
                            formatter={(value) => formatCurrency(value)}
                            labelFormatter={(label, items) =>
                                items?.[0]?.payload?.monthLabel || label
                            }
                        />
                        <Legend
                            onClick={(payload) => {
                                const category = payload.value;
                                setHidden((state) =>
                                    state.includes(category)
                                        ? state.filter(
                                              (item) => item !== category,
                                          )
                                        : [...state, category],
                                );
                            }}
                        />
                        {activeCategories.map((category) => (
                            <Line
                                key={category}
                                type="monotone"
                                dataKey={category}
                                name={category}
                                stroke={CATEGORY_COLOR_MAP[category]}
                                strokeWidth={2.4}
                                dot={{ r: 3 }}
                                activeDot={{ r: 5 }}
                            />
                        ))}
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
};

export default CategoryTrend;
