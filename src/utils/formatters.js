import { format, parseISO } from "date-fns";

const currencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});

const percentFormatter = new Intl.NumberFormat("en-US", {
    style: "percent",
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
});

export const formatCurrency = (value) => currencyFormatter.format(value || 0);

export const formatDate = (isoDate, pattern = "MMM dd, yyyy") =>
    format(parseISO(isoDate), pattern);

export const formatMonth = (isoDate) => format(parseISO(isoDate), "MMM yyyy");

export const formatPercent = (value) =>
    percentFormatter.format(Number.isFinite(value) ? value : 0);
