export default function Button({
    variant = 'primary',
    size="md",
    loading=false,
    children,
    className = "",
    ...rest
}) {
    const base ="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";
    const variants = {
        primary: "bg-blue-600 text-white shadow-sm hover:bg-blue-700",
        outline:"border border-line bg-white text-ink hover:border-moss-500 hover:text-moss-700",
        ghost:"text-ink hover:bg-ink/5",
    };
    const sizes = {
        sm: "px-3 py-2 text-sm",
        md: "px-4 py-2.5 text-sm",
        lg: "px-5 py-2.5 text-base",
};
    return (
        <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} disabled={loading} aria-busy={loading} {...rest}>
        {loading && (
            <span aria-hidden="true" className="h-3.5 w-3.5 animate-spin rounded-full border border-white/40 border-t-white"/>
        )}
            {children}
        </button>
    );
}