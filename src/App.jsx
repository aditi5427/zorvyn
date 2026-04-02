import { useEffect, useState } from "react";
import {
    BrowserRouter,
    Route,
    Routes,
    useLocation,
    useNavigate,
} from "react-router-dom";
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import MobileNav from "./components/layout/MobileNav";
import Toast from "./components/ui/Toast";
import { DashboardSkeleton } from "./components/ui/Skeleton";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Insights from "./pages/Insights";
import { useFinanceStore } from "./store/useFinanceStore";

const AppContent = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const transactions = useFinanceStore((state) => state.transactions);
    const filters = useFinanceStore((state) => state.filters);
    const role = useFinanceStore((state) => state.role);
    const darkMode = useFinanceStore((state) => state.darkMode);
    const setRole = useFinanceStore((state) => state.setRole);
    const setFilter = useFinanceStore((state) => state.setFilter);
    const clearFilters = useFinanceStore((state) => state.clearFilters);
    const toggleDark = useFinanceStore((state) => state.toggleDark);
    const addTransaction = useFinanceStore((state) => state.addTransaction);
    const editTransaction = useFinanceStore((state) => state.editTransaction);
    const deleteTransaction = useFinanceStore(
        (state) => state.deleteTransaction,
    );
    const exportCSV = useFinanceStore((state) => state.exportCSV);
    const exportJSON = useFinanceStore((state) => state.exportJSON);
    const addToast = useFinanceStore((state) => state.addToast);

    const [loading, setLoading] = useState(true);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const timer = window.setTimeout(() => setLoading(false), 300);
        return () => window.clearTimeout(timer);
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", darkMode);
    }, [darkMode]);

    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    return (
        <div className="min-h-screen bg-slate-100 transition-colors duration-200 dark:bg-slate-950">
            <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,_rgba(37,99,235,0.12),_transparent_40%),radial-gradient(circle_at_85%_10%,_rgba(14,165,233,0.14),_transparent_36%),radial-gradient(circle_at_50%_100%,_rgba(20,184,166,0.1),_transparent_40%)]" />

            <div className="mx-auto flex min-h-screen max-w-[1600px]">
                <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

                <main className="flex min-h-screen flex-1 flex-col pb-20 sm:pb-6">
                    <Header
                        role={role}
                        darkMode={darkMode}
                        onOpenMenu={() => setMenuOpen(true)}
                        onToggleDark={toggleDark}
                        onRoleChange={(nextRole) => {
                            setRole(nextRole);
                            addToast(
                                `Switched to ${nextRole === "admin" ? "Admin" : "Viewer"} mode`,
                                "info",
                            );
                        }}
                    />

                    <section className="flex-1 p-4 sm:p-6">
                        {loading ? (
                            <DashboardSkeleton />
                        ) : (
                            <Routes location={location} key={location.pathname}>
                                <Route
                                    path="/"
                                    element={
                                        <Dashboard
                                            transactions={transactions}
                                            darkMode={darkMode}
                                            filters={filters}
                                            onSelectCategory={(category) => {
                                                setFilter("category", category);
                                                navigate("/transactions");
                                                addToast(
                                                    `Filtered by ${category}`,
                                                    "info",
                                                );
                                            }}
                                        />
                                    }
                                />
                                <Route
                                    path="/transactions"
                                    element={
                                        <Transactions
                                            transactions={transactions}
                                            filters={filters}
                                            setFilter={setFilter}
                                            clearFilters={clearFilters}
                                            role={role}
                                            addTransaction={addTransaction}
                                            editTransaction={editTransaction}
                                            deleteTransaction={
                                                deleteTransaction
                                            }
                                            exportCSV={exportCSV}
                                            exportJSON={exportJSON}
                                            addToast={addToast}
                                        />
                                    }
                                />
                                <Route
                                    path="/insights"
                                    element={
                                        <Insights
                                            transactions={transactions}
                                            darkMode={darkMode}
                                        />
                                    }
                                />
                            </Routes>
                        )}
                    </section>
                </main>
            </div>

            <MobileNav />
            <Toast />
        </div>
    );
};

function App() {
    return (
        <BrowserRouter>
            <AppContent />
        </BrowserRouter>
    );
}

export default App;
