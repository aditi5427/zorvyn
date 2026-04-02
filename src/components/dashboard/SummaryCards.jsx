import {
    ArrowDownRight,
    ArrowUpRight,
    PiggyBank,
    TrendingDown,
    TrendingUp,
    Wallet,
} from "lucide-react";
import Card from "../ui/Card";
import { formatCurrency, formatPercent } from "../../utils/formatters";

const Stat = ({ title, value, icon, delta, accent = "text-slate-900" }) => {
    const up = delta >= 0;
    const IconComponent = icon;

    return (
        <Card>
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        {title}
                    </p>
                    <p
                        className={`mt-2 text-2xl font-semibold ${accent} dark:text-slate-100`}
                    >
                        {value}
                    </p>
                </div>
                <div className="rounded-xl bg-slate-100 p-2 text-slate-700 dark:bg-slate-800 dark:text-slate-100">
                    {IconComponent ? <IconComponent size={18} /> : null}
                </div>
            </div>
            <div
                className={`mt-4 inline-flex items-center gap-1 text-xs font-semibold ${up ? "text-emerald-600" : "text-rose-600"}`}
            >
                {up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                <span>{formatPercent(Math.abs(delta))} vs last month</span>
            </div>
        </Card>
    );
};

const SavingsRing = ({ value }) => {
    const pct = Math.max(0, Math.min(100, Math.round(value * 100)));

    return (
        <div className="relative h-20 w-20">
            <svg className="h-20 w-20 -rotate-90">
                <circle
                    cx="40"
                    cy="40"
                    r="32"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    className="text-slate-200 dark:text-slate-700"
                />
                <circle
                    cx="40"
                    cy="40"
                    r="32"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={201}
                    strokeDashoffset={201 - (pct / 100) * 201}
                    className="text-blue-600 transition-all duration-500"
                />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-slate-700 dark:text-slate-100">
                {pct}%
            </span>
        </div>
    );
};

const SummaryCards = ({ totals, delta }) => (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
            title="Total Balance"
            value={formatCurrency(totals.balance)}
            icon={Wallet}
            delta={delta.balance}
        />
        <Stat
            title="Total Income"
            value={formatCurrency(totals.income)}
            icon={TrendingUp}
            delta={delta.income}
            accent="text-emerald-600"
        />
        <Stat
            title="Total Expenses"
            value={formatCurrency(totals.expense)}
            icon={TrendingDown}
            delta={delta.expense}
            accent="text-rose-600"
        />

        <Card>
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Savings Rate
                    </p>
                    <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                        {formatPercent(totals.savingsRate)}
                    </p>
                    <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                        <PiggyBank size={14} />
                        <span>Income kept after expenses</span>
                    </div>
                </div>
                <SavingsRing value={totals.savingsRate} />
            </div>
        </Card>
    </div>
);

export default SummaryCards;
