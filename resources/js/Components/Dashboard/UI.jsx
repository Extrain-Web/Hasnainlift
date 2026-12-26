import Icon from "../Shared/Icon";

// ---------- Reusable design blocks for every dashboard page (design only) ----------

export const PageHeader = ({ title, subtitle, children }) => (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
            <h1 className="text-2xl font-semibold text-white">{title}</h1>
            {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
        </div>
        {children && <div className="flex flex-wrap items-center gap-3">{children}</div>}
    </div>
);

export const Panel = ({ title, action, children, className = "", bodyClassName = "p-5" }) => (
    <div className={`rounded-2xl border border-white/10 bg-slate-900/60 ${className}`}>
        {title && (
            <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
                <h2 className="font-semibold text-white">{title}</h2>
                {action}
            </div>
        )}
        <div className={bodyClassName}>{children}</div>
    </div>
);

const tones = {
    teal: "bg-teal-500/10 text-teal-300 ring-teal-400/30",
    sky: "bg-sky-500/10 text-sky-300 ring-sky-400/30",
    amber: "bg-amber-500/10 text-amber-300 ring-amber-400/30",
    green: "bg-emerald-500/10 text-emerald-300 ring-emerald-400/30",
    red: "bg-red-500/10 text-red-300 ring-red-400/30",
    slate: "bg-white/5 text-slate-300 ring-white/15",
};

export const Badge = ({ tone = "slate", children }) => (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ring-1 ${tones[tone]}`}>
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
        {children}
    </span>
);

export const Button = ({ variant = "primary", icon, children, className = "" }) => {
    const styles = {
        primary: "bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-lg shadow-amber-500/20",
        secondary: "border border-white/15 text-slate-200 hover:border-white/30 hover:bg-white/5",
        danger: "border border-red-500/30 text-red-300 hover:bg-red-500/10",
    };
    return (
        <button
            type="button"
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${styles[variant]} ${className}`}
        >
            {icon && <Icon name={icon} className="h-4 w-4" />}
            {children}
        </button>
    );
};

export const IconButton = ({ icon, label, tone = "default" }) => (
    <button
        type="button"
        aria-label={label}
        title={label}
        className={`flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 transition ${
            tone === "danger"
                ? "text-slate-400 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
                : "text-slate-400 hover:border-white/25 hover:bg-white/5 hover:text-white"
        }`}
    >
        <Icon name={icon} className="h-4 w-4" />
    </button>
);

export const SearchInput = ({ placeholder = "Search..." }) => (
    <label className="relative block">
        <Icon name="search" className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
            placeholder={placeholder}
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] py-2.5 pr-3 pl-9 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-teal-400/60 sm:w-64"
        />
    </label>
);

// Visual on/off switch
export const Switch = ({ on }) => (
    <span className={`relative inline-block h-6 w-11 shrink-0 rounded-full ${on ? "bg-teal-500" : "bg-white/15"}`}>
        <span className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white shadow ${on ? "translate-x-5" : ""}`} />
    </span>
);

// Tab-like filter pills (first one shown as selected)
export const FilterTabs = ({ items, active = 0 }) => (
    <div className="flex flex-wrap gap-2">
        {items.map((item, index) => (
            <button
                key={item.label}
                type="button"
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm transition ${
                    index === active
                        ? "border-amber-400/60 bg-amber-500/10 text-amber-300"
                        : "border-white/10 text-slate-400 hover:border-white/25 hover:text-white"
                }`}
            >
                {item.label}
                {item.count !== undefined && (
                    <span className={`rounded-md px-1.5 text-xs ${index === active ? "bg-amber-500/20" : "bg-white/10"}`}>{item.count}</span>
                )}
            </button>
        ))}
    </div>
);

const fieldClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-teal-400/60 focus:ring-4 focus:ring-teal-400/10";

// Input for forms (design only)
export const Field = ({ label, value, type = "text", rows, full, options }) => (
    <label className={`block ${full || rows ? "sm:col-span-2" : ""}`}>
        <span className="mb-1.5 block text-sm text-slate-300">{label}</span>
        {rows ? (
            <textarea rows={rows} defaultValue={value} className={`${fieldClass} resize-none`} />
        ) : options ? (
            <select defaultValue={value} className={fieldClass}>
                {options.map((option) => (
                    <option key={option} className="bg-slate-900">
                        {option}
                    </option>
                ))}
            </select>
        ) : (
            <input type={type} defaultValue={value} className={fieldClass} />
        )}
    </label>
);

// "Showing 1–10 of 48" + page numbers
export const Pagination = ({ shown, total }) => (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-white/5 px-5 py-4 text-sm text-slate-500 sm:flex-row">
        <p>
            Showing <span className="text-slate-300">{shown}</span> of <span className="text-slate-300">{total}</span>
        </p>
        <div className="flex gap-1.5">
            {["left", 1, 2, 3, "right"].map((item) => (
                <button
                    key={item}
                    type="button"
                    className={`flex h-8 min-w-8 items-center justify-center rounded-lg border px-2 ${
                        item === 1 ? "border-amber-400/60 bg-amber-500/10 text-amber-300" : "border-white/10 hover:border-white/25 hover:text-white"
                    }`}
                >
                    {typeof item === "number" ? item : <Icon name={item} className="h-3.5 w-3.5" />}
                </button>
            ))}
        </div>
    </div>
);
