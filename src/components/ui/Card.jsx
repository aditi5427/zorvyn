const Card = ({ className = "", children }) => (
    <article
        className={`rounded-2xl border border-slate-200/70 bg-white/90 p-5 shadow-sm backdrop-blur transition-shadow duration-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/80 ${className}`}
    >
        {children}
    </article>
);

export default Card;
