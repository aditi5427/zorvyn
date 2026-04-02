import {
    CalendarRange,
    CircleDollarSign,
    PiggyBank,
    TrendingUp,
} from "lucide-react";
import Card from "../ui/Card";
import {
    formatCurrency,
    formatDate,
    formatPercent,
} from "../../utils/formatters";

const InsightCards = ({ insights }) => {
    const cards = [
        {
            title: "Highest Spending Category",
            body: `${insights.highestCategory.name} - ${formatCurrency(insights.highestCategory.value)}`,
            sub: `${formatPercent(insights.highestCategoryPercent)} of all expenses`,
            icon: TrendingUp,
        },
        {
            title: "Best Savings Month",
            body: insights.bestSavingsMonth.monthLabel,
            sub: `Net savings ${formatCurrency(insights.bestSavingsMonth.net)}`,
            icon: PiggyBank,
        },
        {
            title: "Average Monthly Spend",
            body: formatCurrency(insights.avgMonthlySpend),
            sub: "Rolling 3-month average",
            icon: CalendarRange,
        },
        {
            title: "Largest Single Expense",
            body: `${insights.largestExpense.description}`,
            sub: `${formatCurrency(insights.largestExpense.amount)} on ${formatDate(insights.largestExpense.date)}`,
            icon: CircleDollarSign,
        },
    ];

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map((item) => {
                const Icon = item.icon;
                return (
                    <Card key={item.title}>
                        <div className="flex items-start justify-between gap-3">
                            <div>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    {item.title}
                                </p>
                                <p className="mt-2 text-base font-semibold text-slate-900 dark:text-slate-100">
                                    {item.body}
                                </p>
                                <p className="mt-2 text-xs text-slate-500 dark:text-slate-300">
                                    {item.sub}
                                </p>
                            </div>
                            <div className="rounded-xl bg-slate-100 p-2 text-slate-700 dark:bg-slate-800 dark:text-slate-100">
                                <Icon size={16} />
                            </div>
                        </div>
                    </Card>
                );
            })}
        </div>
    );
};

export default InsightCards;
