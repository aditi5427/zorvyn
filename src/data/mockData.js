import { addDays, addHours, startOfMonth, subMonths } from "date-fns";

const uid = () => {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
        return crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const seeded = (seed) => {
    const x = Math.sin(seed * 999) * 10000;
    return x - Math.floor(x);
};

const createTxn = (date, description, amount, category, type) => ({
    id: uid(),
    date: date.toISOString(),
    description,
    amount: Number(amount.toFixed(2)),
    category,
    type,
});

const monthlyTemplates = [
    {
        freelance: 0,
        healthcare: 45,
        entertainment: 140,
        shopping: 130,
        transport: 95,
    },
    {
        freelance: 950,
        healthcare: 210,
        entertainment: 195,
        shopping: 180,
        transport: 120,
    },
    {
        freelance: 0,
        healthcare: 80,
        entertainment: 120,
        shopping: 160,
        transport: 105,
    },
    {
        freelance: 1200,
        healthcare: 60,
        entertainment: 220,
        shopping: 210,
        transport: 125,
    },
    {
        freelance: 650,
        healthcare: 155,
        entertainment: 175,
        shopping: 140,
        transport: 115,
    },
    {
        freelance: 0,
        healthcare: 95,
        entertainment: 165,
        shopping: 170,
        transport: 110,
    },
];

const monthName = (idx) =>
    [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
    ][idx];

const buildMockTransactions = () => {
    const now = new Date();
    const rows = [];

    for (let i = 5; i >= 0; i -= 1) {
        const template = monthlyTemplates[5 - i];
        const monthStart = startOfMonth(subMonths(now, i));
        const monthLabel = monthName(monthStart.getMonth());

        const salaryAmount = 5000 + Math.round(seeded(i + 1) * 300);
        rows.push(
            createTxn(
                addHours(addDays(monthStart, 1), 9),
                `Salary Deposit - ${monthLabel}`,
                salaryAmount,
                "Salary",
                "income",
            ),
        );

        if (template.freelance > 0) {
            rows.push(
                createTxn(
                    addHours(addDays(monthStart, 18), 11),
                    `Freelance Project Payout - ${monthLabel}`,
                    template.freelance,
                    "Freelance",
                    "income",
                ),
            );
        }

        rows.push(
            createTxn(
                addHours(addDays(monthStart, 2), 8),
                `Rent - ${monthLabel}`,
                1500,
                "Housing",
                "expense",
            ),
        );

        rows.push(
            createTxn(
                addHours(addDays(monthStart, 6), 7),
                "Electricity & Water Bill",
                120 + Math.round(seeded(i + 21) * 70),
                "Utilities",
                "expense",
            ),
        );

        rows.push(
            createTxn(
                addHours(addDays(monthStart, 11), 16),
                "Groceries - SuperMart",
                190 + Math.round(seeded(i + 35) * 95),
                "Food",
                "expense",
            ),
        );

        rows.push(
            createTxn(
                addHours(addDays(monthStart, 24), 15),
                "Groceries - Fresh Basket",
                170 + Math.round(seeded(i + 49) * 95),
                "Food",
                "expense",
            ),
        );

        rows.push(
            createTxn(
                addHours(addDays(monthStart, 14), 18),
                "Weekend Entertainment",
                template.entertainment,
                "Entertainment",
                "expense",
            ),
        );

        rows.push(
            createTxn(
                addHours(addDays(monthStart, 20), 13),
                "Shopping - Lifestyle",
                template.shopping,
                "Shopping",
                "expense",
            ),
        );

        rows.push(
            createTxn(
                addHours(addDays(monthStart, 9), 9),
                "City Transport & Fuel",
                template.transport,
                "Transport",
                "expense",
            ),
        );

        rows.push(
            createTxn(
                addHours(addDays(monthStart, 16), 10),
                "Healthcare - Pharmacy",
                template.healthcare,
                "Healthcare",
                "expense",
            ),
        );

        rows.push(
            createTxn(
                addHours(addDays(monthStart, 27), 12),
                "Index Fund Investment",
                260 + Math.round(seeded(i + 61) * 180),
                "Investment",
                "expense",
            ),
        );
    }

    return rows.sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const mockTransactions = buildMockTransactions();
