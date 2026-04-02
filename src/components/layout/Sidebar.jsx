import { BarChart3, LayoutDashboard, ReceiptText } from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
    { to: "/", label: "Dashboard", icon: LayoutDashboard },
    { to: "/transactions", label: "Transactions", icon: ReceiptText },
    { to: "/insights", label: "Insights", icon: BarChart3 },
];

const Sidebar = ({ open, onClose }) => {
    const baseLink =
        "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-200";

    const content = (
        <aside className="flex h-full w-64 flex-col border-r border-slate-200 bg-white/80 p-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
            <div className="mb-8 px-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
                    Finance OS
                </p>
                <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                    Control Panel
                </h1>
            </div>
            <nav className="space-y-1">
                {links.map((item) => {
                    const Icon = item.icon;
                    return (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            onClick={onClose}
                            className={({ isActive }) =>
                                `${baseLink} ${
                                    isActive
                                        ? "bg-blue-600 text-white shadow"
                                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                                }`
                            }
                        >
                            <Icon size={17} />
                            <span>{item.label}</span>
                        </NavLink>
                    );
                })}
            </nav>
            <p className="mt-auto px-2 text-xs text-slate-500 dark:text-slate-400">
                Crafted for clear financial decisions.
            </p>
        </aside>
    );

    return (
        <>
            <div className="hidden h-screen lg:block">{content}</div>
            <div
                className={`fixed inset-0 z-40 bg-slate-950/40 transition-opacity duration-200 lg:hidden ${
                    open ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
                onClick={onClose}
                role="presentation"
            />
            <div
                className={`fixed inset-y-0 left-0 z-50 transition-transform duration-300 lg:hidden ${
                    open ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                {content}
            </div>
        </>
    );
};

export default Sidebar;
