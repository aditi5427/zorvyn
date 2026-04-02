import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { mockTransactions } from "../data/mockData";
import { applyFilters } from "../utils/calculations";
import {
    exportTransactionsCSV,
    exportTransactionsJSON,
} from "../utils/exportUtils";

const defaultFilters = {
    search: "",
    category: "All",
    type: "All",
    dateRange: "All",
};

const uid = () => {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
        return crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

export const useFinanceStore = create(
    persist(
        (set, get) => ({
            transactions: mockTransactions,
            role: "viewer",
            filters: defaultFilters,
            darkMode: false,
            toasts: [],

            addTransaction: (payload) => {
                const tx = { ...payload, id: uid() };
                set((state) => ({ transactions: [tx, ...state.transactions] }));
            },

            editTransaction: (id, payload) => {
                set((state) => ({
                    transactions: state.transactions.map((item) =>
                        item.id === id ? { ...item, ...payload } : item,
                    ),
                }));
            },

            deleteTransaction: (id) => {
                set((state) => ({
                    transactions: state.transactions.filter(
                        (item) => item.id !== id,
                    ),
                }));
            },

            setRole: (role) => set({ role }),

            setFilter: (key, value) =>
                set((state) => ({
                    filters: {
                        ...state.filters,
                        [key]: value,
                    },
                })),

            clearFilters: () => set({ filters: defaultFilters }),

            toggleDark: () => set((state) => ({ darkMode: !state.darkMode })),

            exportCSV: (items) => {
                const rows =
                    items || applyFilters(get().transactions, get().filters);
                exportTransactionsCSV(rows);
            },

            exportJSON: (items) => {
                const rows =
                    items || applyFilters(get().transactions, get().filters);
                exportTransactionsJSON(rows);
            },

            addToast: (message, type = "info") => {
                const id = uid();
                set((state) => ({
                    toasts: [...state.toasts, { id, message, type }],
                }));

                window.setTimeout(() => {
                    get().removeToast(id);
                }, 2200);
            },

            removeToast: (id) => {
                set((state) => ({
                    toasts: state.toasts.filter((item) => item.id !== id),
                }));
            },
        }),
        {
            name: "finance-dashboard-store",
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                transactions: state.transactions,
                role: state.role,
                darkMode: state.darkMode,
            }),
        },
    ),
);
