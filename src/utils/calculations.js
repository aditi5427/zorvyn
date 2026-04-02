import {
    endOfMonth,
    format,
    isWithinInterval,
    parseISO,
    startOfMonth,
    subMonths,
} from "date-fns";

export const getLastSixMonths = () => {
    const now = new Date();
    return Array.from({ length: 6 }).map((_, idx) => {
        const d = subMonths(now, 5 - idx);
        return {
            key: format(d, "yyyy-MM"),
            label: format(d, "MMM"),
            fullLabel: format(d, "MMM yyyy"),
        };
    });
};

export const applyFilters = (transactions, filters) => {
    const search = filters.search.trim().toLowerCase();

    return transactions.filter((item) => {
        const matchesSearch =
            !search || item.description.toLowerCase().includes(search);
        const matchesCategory =
            filters.category === "All" || item.category === filters.category;
        const matchesType =
            filters.type === "All" || item.type === filters.type;

        let matchesDate = true;
        if (filters.dateRange && filters.dateRange !== "All") {
            const itemDate = parseISO(item.date);
            const monthDate = new Date(`${filters.dateRange}-01T00:00:00`);
            matchesDate = isWithinInterval(itemDate, {
                start: startOfMonth(monthDate),
                end: endOfMonth(monthDate),
            });
        }

        return matchesSearch && matchesCategory && matchesType && matchesDate;
    });
};

export const getTotals = (transactions) => {
    const totals = transactions.reduce(
        (acc, item) => {
            if (item.type === "income") {
                acc.income += item.amount;
            } else {
                acc.expense += item.amount;
            }
            return acc;
        },
        { income: 0, expense: 0 },
    );

    totals.balance = totals.income - totals.expense;
    totals.savingsRate = totals.income ? totals.balance / totals.income : 0;
    return totals;
};

export const getMonthlyIncomeExpenses = (transactions) => {
    const months = getLastSixMonths();
    return months.map((month) => {
        const rows = transactions.filter(
            (item) => format(parseISO(item.date), "yyyy-MM") === month.key,
        );
        const income = rows
            .filter((item) => item.type === "income")
            .reduce((sum, item) => sum + item.amount, 0);
        const expense = rows
            .filter((item) => item.type === "expense")
            .reduce((sum, item) => sum + item.amount, 0);

        return {
            month: month.label,
            monthKey: month.key,
            monthLabel: month.fullLabel,
            income,
            expense,
            net: income - expense,
        };
    });
};

export const getCumulativeBalanceSeries = (transactions) => {
    let running = 0;
    return getMonthlyIncomeExpenses(transactions).map((item) => {
        running += item.net;
        return {
            month: item.month,
            balance: running,
            monthLabel: item.monthLabel,
        };
    });
};

export const getExpenseCategoryBreakdown = (transactions) => {
    const categoryMap = {};
    transactions
        .filter((item) => item.type === "expense")
        .forEach((item) => {
            categoryMap[item.category] =
                (categoryMap[item.category] || 0) + item.amount;
        });

    const sorted = Object.entries(categoryMap)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value);

    const top = sorted.slice(0, 6);
    const rest = sorted.slice(6).reduce((sum, row) => sum + row.value, 0);

    if (rest > 0) {
        top.push({ name: "Other", value: rest });
    }

    return top;
};

export const getTop3ExpenseCategories = (transactions) =>
    getExpenseCategoryBreakdown(transactions)
        .filter((item) => item.name !== "Other")
        .slice(0, 3)
        .map((item) => item.name);

export const getCategoryTrendSeries = (transactions, categories) => {
    const monthly = getLastSixMonths();

    return monthly.map((month) => {
        const row = { month: month.label, monthLabel: month.fullLabel };

        categories.forEach((category) => {
            row[category] = transactions
                .filter(
                    (item) =>
                        item.type === "expense" &&
                        item.category === category &&
                        format(parseISO(item.date), "yyyy-MM") === month.key,
                )
                .reduce((sum, item) => sum + item.amount, 0);
        });

        return row;
    });
};

export const getInsights = (transactions) => {
    const totals = getTotals(transactions);
    const expenses = transactions.filter((item) => item.type === "expense");
    const expenseByCategory = getExpenseCategoryBreakdown(transactions);
    const monthly = getMonthlyIncomeExpenses(transactions);

    const highestCategory = expenseByCategory[0] || { name: "N/A", value: 0 };
    const bestSavingsMonth = monthly.reduce(
        (best, row) => (row.net > best.net ? row : best),
        monthly[0] || { monthLabel: "N/A", net: 0 },
    );

    const rolling3 = monthly.slice(-3);
    const avgMonthlySpend = rolling3.length
        ? rolling3.reduce((sum, row) => sum + row.expense, 0) / rolling3.length
        : 0;

    const largestExpense = expenses.reduce(
        (max, row) => (row.amount > max.amount ? row : max),
        expenses[0] || {
            description: "N/A",
            amount: 0,
            date: new Date().toISOString(),
        },
    );

    return {
        highestCategory,
        highestCategoryPercent: totals.expense
            ? highestCategory.value / totals.expense
            : 0,
        bestSavingsMonth,
        avgMonthlySpend,
        largestExpense,
    };
};

export const getPreviousMonthDelta = (transactions) => {
    const monthly = getMonthlyIncomeExpenses(transactions);
    const current = monthly[monthly.length - 1] || {
        income: 0,
        expense: 0,
        net: 0,
    };
    const prev = monthly[monthly.length - 2] || {
        income: 0,
        expense: 0,
        net: 0,
    };

    const safeDelta = (curr, old) => {
        if (!old) return 0;
        return (curr - old) / Math.abs(old);
    };

    return {
        income: safeDelta(current.income, prev.income),
        expense: safeDelta(current.expense, prev.expense),
        balance: safeDelta(current.net, prev.net),
    };
};
