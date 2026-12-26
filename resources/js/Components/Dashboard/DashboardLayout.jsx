import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import Icon from "../Shared/Icon";

const menu = [
    {
        group: "Main",
        items: [
            { name: "Overview", path: "/dashboard", icon: "grid", end: true },
            { name: "Inquiries", path: "/dashboard/inquiries", icon: "inbox", badge: 3 },
        ],
    },
    {
        group: "Website Content",
        items: [
            { name: "Products", path: "/dashboard/products", icon: "box" },
            { name: "Projects", path: "/dashboard/projects", icon: "building" },
            { name: "Media", path: "/dashboard/media", icon: "image" },
            { name: "FAQs", path: "/dashboard/faqs", icon: "help" },
            { name: "Offices", path: "/dashboard/offices", icon: "pin" },
        ],
    },
    {
        group: "System",
        items: [{ name: "Settings", path: "/dashboard/settings", icon: "gear" }],
    },
];

const DashboardLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();

    const current = menu
        .flatMap((group) => group.items)
        .find((item) => (item.end ? location.pathname === item.path : location.pathname.startsWith(item.path)));

    return (
        <div className="min-h-screen bg-[#070b11] font-sans text-slate-200">
            {/* Mobile overlay */}
            {sidebarOpen && <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)} />}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/10 bg-slate-950 transition-transform duration-300 lg:translate-x-0 ${
                    sidebarOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 shadow-lg shadow-teal-500/30">
                        <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="5" y="3" width="14" height="18" rx="2" />
                            <path d="M9 9l3-3 3 3M9 15l3 3 3-3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </span>
                    <span className="leading-tight">
                        <span className="block font-heading font-semibold text-white">Hasnain Lift</span>
                        <span className="block text-xs text-amber-400">Admin Panel</span>
                    </span>
                </div>

                <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6">
                    {menu.map((group) => (
                        <div key={group.group}>
                            <p className="mb-2 px-3 text-[11px] font-semibold tracking-[0.2em] text-slate-500 uppercase">{group.group}</p>
                            <ul className="space-y-1">
                                {group.items.map((item) => (
                                    <li key={item.path}>
                                        <NavLink
                                            to={item.path}
                                            end={item.end}
                                            onClick={() => setSidebarOpen(false)}
                                            className={({ isActive }) =>
                                                `relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                                                    isActive
                                                        ? "bg-gradient-to-r from-amber-500/15 to-transparent font-medium text-white"
                                                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                                                }`
                                            }
                                        >
                                            {({ isActive }) => (
                                                <>
                                                    {isActive && <span className="absolute top-2 bottom-2 left-0 w-1 rounded-r-full bg-amber-400" />}
                                                    <Icon name={item.icon} className={`h-[18px] w-[18px] ${isActive ? "text-amber-400" : ""}`} />
                                                    <span className="flex-1">{item.name}</span>
                                                    {item.badge && (
                                                        <span className="rounded-full bg-teal-500 px-2 py-0.5 text-[11px] font-semibold text-white">
                                                            {item.badge}
                                                        </span>
                                                    )}
                                                </>
                                            )}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>

                {/* Storage card + website link */}
                <div className="space-y-3 border-t border-white/10 p-4">
                    <div className="rounded-xl bg-gradient-to-br from-teal-600/20 to-slate-900 p-4">
                        <p className="text-sm font-medium text-white">Media Storage</p>
                        <p className="mt-0.5 text-xs text-slate-400">3.2 GB of 10 GB used</p>
                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                            <div className="h-full w-[32%] rounded-full bg-gradient-to-r from-teal-400 to-amber-400" />
                        </div>
                    </div>
                    <Link
                        to="/"
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-400 transition hover:bg-white/5 hover:text-white"
                    >
                        <Icon name="external" className="h-[18px] w-[18px]" />
                        View Website
                    </Link>
                </div>
            </aside>

            {/* Main area */}
            <div className="lg:pl-72">
                {/* Top bar */}
                <header className="sticky top-0 z-30 flex h-20 items-center gap-4 border-b border-white/10 bg-[#070b11]/85 px-5 backdrop-blur-xl sm:px-8">
                    <button
                        type="button"
                        aria-label="Open menu"
                        onClick={() => setSidebarOpen(true)}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 lg:hidden"
                    >
                        <Icon name="menu" className="h-5 w-5" />
                    </button>

                    <div className="min-w-0 flex-1">
                        <p className="text-xs text-slate-500">
                            Dashboard{current && current.name !== "Overview" && <> / <span className="text-slate-300">{current.name}</span></>}
                        </p>
                        <p className="truncate text-sm font-medium text-white">
                            {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                        </p>
                    </div>

                    <label className="relative hidden md:block">
                        <Icon name="search" className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
                        <input
                            placeholder="Search anything..."
                            className="w-72 rounded-xl border border-white/10 bg-white/[0.03] py-2.5 pr-3 pl-9 text-sm text-white placeholder:text-slate-500 outline-none focus:border-teal-400/60"
                        />
                    </label>

                    <button
                        type="button"
                        aria-label="Notifications"
                        className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-300 transition hover:border-white/25 hover:text-white"
                    >
                        <Icon name="bell" className="h-5 w-5" />
                        <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                            3
                        </span>
                    </button>

                    <div className="flex items-center gap-3 rounded-xl border border-white/10 py-1.5 pr-4 pl-1.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 text-sm font-semibold text-slate-950">
                            A
                        </span>
                        <span className="hidden leading-tight sm:block">
                            <span className="block text-sm font-medium text-white">Admin</span>
                            <span className="block text-xs text-slate-500">Super Admin</span>
                        </span>
                    </div>
                </header>

                <main key={location.pathname} className="animate-fade-in p-5 sm:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
