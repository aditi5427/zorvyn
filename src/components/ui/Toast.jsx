import { CheckCircle2, Info, TriangleAlert } from "lucide-react";
import { useFinanceStore } from "../../store/useFinanceStore";

const iconMap = {
    success: CheckCircle2,
    error: TriangleAlert,
    info: Info,
};

const bgMap = {
    success: "bg-emerald-600",
    error: "bg-rose-600",
    info: "bg-slate-800",
};

const Toast = () => {
    const toasts = useFinanceStore((state) => state.toasts);

    return (
        <div className="pointer-events-none fixed right-4 top-4 z-[60] space-y-2">
            {toasts.map((toast) => {
                const Icon = iconMap[toast.type] || Info;
                const bg = bgMap[toast.type] || bgMap.info;

                return (
                    <div
                        key={toast.id}
                        className={`${bg} pointer-events-auto flex min-w-60 items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-white shadow-lg animate-slide-in`}
                    >
                        <Icon size={16} />
                        <span>{toast.message}</span>
                    </div>
                );
            })}
        </div>
    );
};

export default Toast;
