import { useEffect, useRef } from "react";
import Ico from "./icons";

export const PageHeader = ({ title, subtitle, children }) => (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
            <h1 className="text-2xl font-semibold text-white">{title}</h1>
            {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
        </div>
        {children && <div className="flex flex-wrap items-center gap-3">{children}</div>}
    </div>
);

export const Panel = ({ title, action, children, className = "", bodyClassName = "p-5" }) => (
    <div className={`rounded-2xl border border-white/10 bg-slate-900/60 ${className}`}>
        {title && (
            <div className="flex items-center justify-between gap-3 border-b border-white/5 px-5 py-4">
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

const variants = {
    primary: "bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-lg shadow-amber-500/20",
    secondary: "border border-white/15 text-slate-200 hover:border-white/30 hover:bg-white/5",
    danger: "border border-red-500/30 text-red-300 hover:bg-red-500/10",
    dangerSolid: "bg-red-500 text-white hover:bg-red-400",
    ghost: "text-slate-300 hover:bg-white/5 hover:text-white",
};

export const Spinner = ({ className = "h-4 w-4" }) => (
    <svg className={`animate-spin ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" className="opacity-25" />
        <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
);

export const Button = ({ variant = "primary", icon, loading, size = "md", children, className = "", ...rest }) => (
    <button
        type="button"
        {...rest}
        disabled={loading || rest.disabled}
        className={`inline-flex items-center justify-center gap-2 rounded-xl font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 disabled:cursor-not-allowed disabled:opacity-50 ${
            size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2.5 text-sm"
        } ${variants[variant]} ${className}`}
    >
        {loading ? <Spinner /> : icon && <Ico name={icon} />}
        {children}
    </button>
);

export const IconButton = ({ icon, label, tone = "default", className = "", ...rest }) => (
    <button
        type="button"
        aria-label={label}
        title={label}
        {...rest}
        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 disabled:opacity-30 ${
            tone === "danger" ? "text-slate-400 hover:bg-red-500/10 hover:text-red-300" : "text-slate-400 hover:bg-white/10 hover:text-white"
        } ${className}`}
    >
        <Ico name={icon} />
    </button>
);

export const inputClass =
    "w-full rounded-xl border border-white/10 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400/60 focus:ring-2 focus:ring-amber-400/20 focus:outline-none disabled:opacity-60";

export const Skeleton = ({ className = "h-4 w-full" }) => <div className={`animate-pulse rounded-lg bg-white/5 ${className}`} />;

export const ErrorBanner = ({ error, onRetry }) => (
    <div role="alert" className="flex flex-wrap items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
        <Ico name="alert" className="h-4 w-4 shrink-0" />
        <span className="min-w-0 flex-1">{typeof error === "string" ? error : error?.message || "Something went wrong."}</span>
        {onRetry && (
            <Button variant="secondary" size="sm" onClick={onRetry}>
                Retry
            </Button>
        )}
    </div>
);

export const EmptyState = ({ icon = "inbox", title, text, children }) => (
    <div className="flex flex-col items-center justify-center gap-2 px-6 py-14 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-slate-400">
            <Ico name={icon} className="h-6 w-6" />
        </span>
        <p className="font-medium text-white">{title}</p>
        {text && <p className="max-w-sm text-sm text-slate-400">{text}</p>}
        {children && <div className="mt-2">{children}</div>}
    </div>
);

const focusable = 'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';

const stack = [];

// Modal / drawer shell with Escape-to-close, focus trap and body scroll lock
export const Modal = ({ open, onClose, title, children, footer, size = "md", side = false }) => {
    const ref = useRef(null);
    const closeRef = useRef(onClose);
    useEffect(() => {
        closeRef.current = onClose;
    });

    useEffect(() => {
        if (!open) return;
        const prev = document.activeElement;
        const node = ref.current;
        const first = node?.querySelector("[data-autofocus]") || node?.querySelector(focusable);
        first?.focus();
        document.body.style.overflow = "hidden";
        stack.push(node);
        const onKey = (e) => {
            if (stack[stack.length - 1] !== node) return; // only the top-most modal reacts
            if (e.key === "Escape") {
                e.stopPropagation();
                closeRef.current();
            }
            if (e.key === "Tab" && node) {
                const items = [...node.querySelectorAll(focusable)];
                if (!items.length) return;
                const a = items[0];
                const z = items[items.length - 1];
                if (e.shiftKey && document.activeElement === a) {
                    e.preventDefault();
                    z.focus();
                } else if (!e.shiftKey && document.activeElement === z) {
                    e.preventDefault();
                    a.focus();
                }
            }
        };
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("keydown", onKey);
            stack.splice(stack.indexOf(node), 1);
            document.body.style.overflow = stack.length ? "hidden" : "";
            prev?.focus?.();
        };
    }, [open]);

    if (!open) return null;
    const widths = { sm: "max-w-md", md: "max-w-xl", lg: "max-w-4xl" };
    return (
        <div className={`fixed inset-0 z-[90] flex ${side ? "justify-end" : "items-center justify-center p-4"}`}>
            <div className="absolute inset-0 bg-black/70" onClick={onClose} aria-hidden="true" />
            <div
                ref={ref}
                role="dialog"
                aria-modal="true"
                aria-label={title}
                className={`relative flex max-h-full w-full flex-col border border-white/10 bg-slate-900 shadow-2xl ${
                    side ? "h-full max-w-lg border-y-0 border-r-0" : `${widths[size]} rounded-2xl`
                }`}
            >
                <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
                    <h2 className="min-w-0 truncate font-semibold text-white">{title}</h2>
                    <IconButton icon="close" label="Close" onClick={onClose} />
                </div>
                <div className="flex-1 overflow-y-auto p-5">{children}</div>
                {footer && <div className="flex flex-wrap justify-end gap-3 border-t border-white/10 px-5 py-4">{footer}</div>}
            </div>
        </div>
    );
};

export const ConfirmDialog = ({ open, title, message, confirmLabel = "Delete", danger = true, loading, onConfirm, onCancel }) => (
    <Modal
        open={open}
        onClose={onCancel}
        title={title}
        size="sm"
        footer={
            <>
                <Button variant="secondary" onClick={onCancel}>
                    Cancel
                </Button>
                <Button variant={danger ? "dangerSolid" : "primary"} loading={loading} onClick={onConfirm} data-autofocus>
                    {confirmLabel}
                </Button>
            </>
        }
    >
        <p className="text-sm text-slate-300">{message}</p>
    </Modal>
);

export const Label = ({ htmlFor, children, hint }) => (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-slate-200">
        {children}
        {hint && <span className="ml-2 text-xs font-normal text-slate-500">{hint}</span>}
    </label>
);
