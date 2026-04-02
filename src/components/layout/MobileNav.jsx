import { BarChart3, LayoutDashboard, ReceiptText } from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
    { to: "/", label: "Dashboard", icon: LayoutDashboard },
    { to: "/transactions", label: "Transactions", icon: ReceiptText },
    { to: "/insights", label: "Insights", icon: BarChart3 },
];

const MobileNav = () => (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/90 px-2 py-2 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90 sm:hidden">
        <div className="grid grid-cols-3 gap-2">
            {links.map((item) => {
                const Icon = item.icon;
                return (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                            `flex flex-col items-center rounded-xl py-2 text-xs font-medium transition ${
                                isActive
                                    ? "bg-blue-600 text-white"
                                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                            }`
                        }
                    >
                        <Icon size={16} />
                        <span className="mt-1">{item.label}</span>
                    </NavLink>
                );
            })}
        </div>
    </nav>
);

export default MobileNav;
