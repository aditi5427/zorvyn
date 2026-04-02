import { Menu, Moon, Sun } from "lucide-react";

const Header = ({ role, onRoleChange, darkMode, onToggleDark, onOpenMenu }) => {
    const roleClass =
        role === "admin"
            ? "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300"
            : "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200";

    return (
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85 sm:px-6">
            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={onOpenMenu}
                        className="rounded-xl border border-slate-300 p-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden"
                    >
                        <Menu size={18} />
                    </button>
                    <div>
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                            Finance Dashboard
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                            Plan, track, and optimize your cash flow.
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <span
                        className={`hidden rounded-full px-3 py-1 text-xs font-semibold sm:inline ${roleClass}`}
                    >
                        {role === "admin" ? "Admin" : "Viewer"}
                    </span>

                    <select
                        value={role}
                        onChange={(e) => onRoleChange(e.target.value)}
                        className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    >
                        <option value="viewer">Switch Role: Viewer</option>
                        <option value="admin">Switch Role: Admin</option>
                    </select>

                    <button
                        type="button"
                        onClick={onToggleDark}
                        className="rounded-xl border border-slate-300 p-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
                    >
                        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
