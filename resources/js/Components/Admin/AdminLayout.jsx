import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { groups } from "../../content/schema";
import { useAuth, useFetch } from "./context";
import Ico from "./icons";

const linkClass = (collapsed) => ({ isActive }) =>
    `relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
        collapsed ? "lg:justify-center lg:px-0" : ""
    } ${isActive ? "bg-gradient-to-r from-amber-500/15 to-transparent font-medium text-white" : "text-slate-400 hover:bg-white/5 hover:text-white"}`;

const AdminLayout = () => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const [open, setOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(() => localStorage.getItem("admin.sidebar") === "1");
    const stats = useFetch("/api/admin/stats");
    const newCount = stats.data?.new ?? 0;
    const pendingReviews = stats.data?.pendingReviews ?? 0;
    const inPages = location.pathname.startsWith("/admin/pages");

    useEffect(() => {
        localStorage.setItem("admin.sidebar", collapsed ? "1" : "0");
    }, [collapsed]);

    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, []);

    const close = () => setOpen(false);
    const label = collapsed ? "lg:hidden" : "";

    return (
        <div className="min-h-screen bg-[#070b11] font-sans text-slate-200">
            {open && <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={close} aria-hidden="true" />}

            <aside
                aria-label="Admin navigation"
                className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/10 bg-slate-950 transition-all duration-300 ${
                    collapsed ? "lg:w-[76px]" : "lg:w-72"
                } ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
            >
                <div className={`flex h-16 shrink-0 items-center gap-3 border-b border-white/10 px-5 ${collapsed ? "lg:justify-center lg:px-0" : ""}`}>
                    <img src="/images/brand/logo-mark.svg" alt="" className="h-10 w-12 shrink-0 object-contain" />
                    <span className={`leading-tight ${label}`}>
                        <span className="block font-heading font-semibold text-white">Hasnain Lift</span>
                        <span className="block text-xs text-amber-400">Admin Panel</span>
                    </span>
                </div>

                <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
                    <NavLink to="/admin" end onClick={close} className={linkClass(collapsed)} title="Overview">
                        <Ico name="grid" className="h-5 w-5 shrink-0" />
                        <span className={label}>Overview</span>
                    </NavLink>
                    <NavLink to="/admin/inquiries" onClick={close} className={linkClass(collapsed)} title="Inquiries">
                        <Ico name="inbox" className="h-5 w-5 shrink-0" />
                        <span className={`flex-1 ${label}`}>Inquiries</span>
                        {newCount > 0 && (
                            <span
                                className={`rounded-full bg-amber-500 px-2 py-0.5 text-[11px] font-semibold text-slate-950 ${
                                    collapsed ? "lg:absolute lg:top-1 lg:right-2 lg:px-1.5 lg:py-0 lg:text-[10px]" : ""
                                }`}
                                aria-label={`${newCount} new inquiries`}
                            >
                                {newCount}
                            </span>
                        )}
                    </NavLink>
                    <NavLink to="/admin/reviews" onClick={close} className={linkClass(collapsed)} title="Reviews">
                        <Ico name="star" className="h-5 w-5 shrink-0" />
                        <span className={`flex-1 ${label}`}>Reviews</span>
                        {pendingReviews > 0 && (
                            <span
                                className={`rounded-full bg-amber-500 px-2 py-0.5 text-[11px] font-semibold text-slate-950 ${
                                    collapsed ? "lg:absolute lg:top-1 lg:right-2 lg:px-1.5 lg:py-0 lg:text-[10px]" : ""
                                }`}
                                aria-label={`${pendingReviews} reviews waiting for approval`}
                            >
                                {pendingReviews}
                            </span>
                        )}
                    </NavLink>

                    <div>
                        <NavLink to="/admin/pages" end={false} onClick={close} className={linkClass(collapsed)} title="Pages">
                            <Ico name="pages" className="h-5 w-5 shrink-0" />
                            <span className={`flex-1 ${label}`}>Pages</span>
                        </NavLink>
                        {inPages && !collapsed && (
                            <ul className="mt-1 ml-5 space-y-0.5 border-l border-white/10 pl-3">
                                {groups.map((g) => (
                                    <li key={g.id}>
                                        <NavLink
                                            to={`/admin/pages/${g.id}`}
                                            onClick={close}
                                            className={({ isActive }) =>
                                                `block rounded-lg px-3 py-1.5 text-[13px] transition ${isActive ? "bg-white/5 font-medium text-amber-300" : "text-slate-400 hover:text-white"}`
                                            }
                                        >
                                            {g.label}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <NavLink to="/admin/media" onClick={close} className={linkClass(collapsed)} title="Media Library">
                        <Ico name="image" className="h-5 w-5 shrink-0" />
                        <span className={label}>Media Library</span>
                    </NavLink>
                    <NavLink to="/admin/users" onClick={close} className={linkClass(collapsed)} title="Admins">
                        <Ico name="lock" className="h-5 w-5 shrink-0" />
                        <span className={label}>Admins</span>
                    </NavLink>
                    <NavLink to="/admin/account" onClick={close} className={linkClass(collapsed)} title="Account">
                        <Ico name="user" className="h-5 w-5 shrink-0" />
                        <span className={label}>Account</span>
                    </NavLink>
                </nav>

                <div className="space-y-1 border-t border-white/10 p-3">
                    <a
                        href="/"
                        target="_blank"
                        rel="noreferrer"
                        title="View website"
                        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-400 hover:bg-white/5 hover:text-white ${collapsed ? "lg:justify-center lg:px-0" : ""}`}
                    >
                        <Ico name="external" className="h-5 w-5 shrink-0" />
                        <span className={label}>View website</span>
                    </a>
                    <button
                        type="button"
                        onClick={logout}
                        title="Log out"
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-400 hover:bg-red-500/10 hover:text-red-300 ${collapsed ? "lg:justify-center lg:px-0" : ""}`}
                    >
                        <Ico name="logout" className="h-5 w-5 shrink-0" />
                        <span className={label}>Log out</span>
                    </button>
                </div>
            </aside>

            <div className={`transition-all duration-300 ${collapsed ? "lg:pl-[76px]" : "lg:pl-72"}`}>
                <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-white/10 bg-[#070b11]/90 px-4 backdrop-blur sm:px-6">
                    <button
                        type="button"
                        onClick={() => setOpen(true)}
                        aria-label="Open menu"
                        className="rounded-lg p-2 text-slate-300 hover:bg-white/10 lg:hidden"
                    >
                        <Ico name="menu" className="h-5 w-5" />
                    </button>
                    <button
                        type="button"
                        onClick={() => setCollapsed((c) => !c)}
                        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                        aria-pressed={collapsed}
                        className="hidden rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white lg:block"
                    >
                        <Ico name="sidebar" className="h-5 w-5" />
                    </button>
                    <div className="flex-1" />
                    <Link to="/admin/account" className="flex items-center gap-2.5 rounded-xl px-2 py-1.5 hover:bg-white/5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500/15 text-sm font-semibold text-amber-300 uppercase">
                            {user?.email?.[0] || "A"}
                        </span>
                        <span className="hidden max-w-[220px] truncate text-sm text-slate-300 sm:block">{user?.email}</span>
                    </Link>
                </header>
                <main className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
                    <Outlet context={{ refreshBadge: stats.reload }} />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
