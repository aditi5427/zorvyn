import { useMemo } from "react";
import SummaryCards from "../components/dashboard/SummaryCards";
import BalanceTrend from "../components/dashboard/BalanceTrend";
import SpendingBreakdown from "../components/dashboard/SpendingBreakdown";
import {
    getCumulativeBalanceSeries,
    getExpenseCategoryBreakdown,
    getPreviousMonthDelta,
    getTotals,
} from "../utils/calculations";

const Dashboard = ({ transactions, darkMode, filters, onSelectCategory }) => {
    const totals = useMemo(() => getTotals(transactions), [transactions]);
    const delta = useMemo(
        () => getPreviousMonthDelta(transactions),
        [transactions],
    );
    const balanceSeries = useMemo(
        () => getCumulativeBalanceSeries(transactions),
        [transactions],
    );
    const expenseBreakdown = useMemo(
        () => getExpenseCategoryBreakdown(transactions),
        [transactions],
    );

    return (
        <div className="space-y-5 animate-fade-in">
            <SummaryCards totals={totals} delta={delta} />

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
                <div className="xl:col-span-2">
                    <BalanceTrend data={balanceSeries} darkMode={darkMode} />
                </div>
                <SpendingBreakdown
                    data={expenseBreakdown}
                    selectedCategory={filters.category}
                    onCategorySelect={onSelectCategory}
                />
            </div>
        </div>
    );
};

export default Dashboard;
