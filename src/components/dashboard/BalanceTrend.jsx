import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import Card from "../ui/Card";
import EmptyState from "../ui/EmptyState";
import { formatCurrency } from "../../utils/formatters";

const BalanceTrend = ({ data, darkMode }) => {
    if (!data.length) {
        return (
            <Card className="h-full">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    Balance Trend
                </h3>
                <div className="mt-4">
                    <EmptyState
                        title="No chart data"
                        message="There are no values for this time range yet."
                    />
                </div>
            </Card>
        );
    }

    return (
        <Card className="h-full">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Balance Trend
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
                Cumulative balance across the last 6 months
            </p>
            <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient
                                id="balanceGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="5%"
                                    stopColor="#2563EB"
                                    stopOpacity={0.35}
                                />
                                <stop
                                    offset="95%"
                                    stopColor="#2563EB"
                                    stopOpacity={0.02}
                                />
                            </linearGradient>
                        </defs>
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
                            contentStyle={{
                                borderRadius: "12px",
                                border: `1px solid ${darkMode ? "#334155" : "#E2E8F0"}`,
                                backgroundColor: darkMode
                                    ? "#0F172A"
                                    : "#FFFFFF",
                            }}
                            formatter={(value) => formatCurrency(value)}
                            labelFormatter={(label, items) =>
                                items?.[0]?.payload?.monthLabel || label
                            }
                        />
                        <Area
                            type="monotone"
                            dataKey="balance"
                            stroke="#2563EB"
                            strokeWidth={2.2}
                            fill="url(#balanceGradient)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
};

export default BalanceTrend;
