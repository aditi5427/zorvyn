import { useMemo } from "react";
import InsightCards from "../components/insights/InsightCards";
import MonthlyComparison from "../components/insights/MonthlyComparison";
import CategoryTrend from "../components/insights/CategoryTrend";
import {
    getCategoryTrendSeries,
    getInsights,
    getMonthlyIncomeExpenses,
    getTop3ExpenseCategories,
} from "../utils/calculations";

const Insights = ({ transactions, darkMode }) => {
    const insights = useMemo(() => getInsights(transactions), [transactions]);
    const monthly = useMemo(
        () => getMonthlyIncomeExpenses(transactions),
        [transactions],
    );
    const top3 = useMemo(
        () => getTop3ExpenseCategories(transactions),
        [transactions],
    );
    const categoryTrend = useMemo(
        () => getCategoryTrendSeries(transactions, top3),
        [transactions, top3],
    );

    return (
        <div className="space-y-5 animate-fade-in">
            <InsightCards insights={insights} />
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                <MonthlyComparison data={monthly} darkMode={darkMode} />
                <CategoryTrend
                    data={categoryTrend}
                    categories={top3}
                    darkMode={darkMode}
                />
            </div>
        </div>
    );
};

export default Insights;
