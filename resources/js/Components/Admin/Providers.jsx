import { useCallback, useEffect, useMemo, useState } from "react";
import api from "../../lib/api";
import { AuthContext, ToastContext } from "./context";
import Ico from "./icons";

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(undefined); // undefined = checking, null = logged out

    useEffect(() => {
        let cancelled = false;
        api("/api/admin/me")
            .then((u) => !cancelled && setUser(u))
            .catch(() => !cancelled && setUser(null));
        return () => {
            cancelled = true;
        };
    }, []);

    const logout = useCallback(async () => {
        try {
            await api("/api/admin/logout", { method: "POST" });
        } catch {
            /* session may already be gone */
        }
        setUser(null);
    }, []);

    const value = useMemo(() => ({ user, setUser, logout }), [user, logout]);
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);
    const toast = useCallback((message, type = "success") => {
        const id = Math.random().toString(36).slice(2);
        setToasts((t) => [...t, { id, message, type }]);
        setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), type === "error" ? 6000 : 3500);
    }, []);

    return (
        <ToastContext.Provider value={toast}>
            {children}
            <div className="pointer-events-none fixed right-4 bottom-4 z-[100] flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2" aria-live="polite">
                {toasts.map((t) => (
                    <div
                        key={t.id}
                        role={t.type === "error" ? "alert" : "status"}
                        className={`pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 text-sm shadow-xl backdrop-blur ${
                            t.type === "error" ? "border-red-500/40 bg-red-950/90 text-red-100" : "border-emerald-500/40 bg-slate-900/95 text-emerald-100"
                        }`}
                    >
                        <Ico name={t.type === "error" ? "alert" : "check"} className="mt-0.5 h-4 w-4 shrink-0" />
                        <span className="flex-1">{t.message}</span>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
};
