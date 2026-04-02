const Skeleton = ({ className = "" }) => (
    <div
        className={`animate-pulse rounded-2xl bg-slate-200/70 dark:bg-slate-700/60 ${className}`}
    />
);

export const DashboardSkeleton = () => (
    <div className="space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, idx) => (
                <Skeleton key={idx} className="h-28" />
            ))}
        </div>
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
            <Skeleton className="h-80 xl:col-span-2" />
            <Skeleton className="h-80" />
        </div>
    </div>
);

export default Skeleton;
