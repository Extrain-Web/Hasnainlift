import { Link } from "react-router";
import Icon from "../../Shared/Icon";
import { PageHeader, Panel, Badge, Button } from "../UI";
import { initialInquiries, monthlyInquiries, INQUIRY_TYPES, STATUS_TONE, formatDate } from "../data";

const stats = [
    { label: "Total Inquiries", value: "165", change: "+18%", icon: "inbox", color: "from-teal-400 to-teal-600" },
    { label: "New This Week", value: "24", change: "+9%", icon: "bell", color: "from-amber-400 to-orange-500" },
    { label: "Projects Won", value: "42", change: "+12%", icon: "award", color: "from-emerald-400 to-emerald-600" },
    { label: "Website Visitors", value: "8.4K", change: "+24%", icon: "users", color: "from-sky-400 to-indigo-500" },
];

const typeColors = ["#2dd4bf", "#f59e0b", "#38bdf8", "#a78bfa", "#64748b"];

// ---- Area chart (SVG) ----
const AreaChart = () => {
    const width = 600;
    const height = 220;
    const max = Math.max(...monthlyInquiries.map((m) => m.value)) * 1.15;
    const step = width / (monthlyInquiries.length - 1);
    const points = monthlyInquiries.map((m, i) => [i * step, height - (m.value / max) * height]);
    const line = points.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ");

    return (
        <div>
            <svg viewBox={`0 -10 ${width} ${height + 20}`} className="h-64 w-full overflow-visible" preserveAspectRatio="none">
                <defs>
                    <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0" />
                    </linearGradient>
                </defs>
                {[0, 1, 2, 3].map((i) => (
                    <line key={i} x1="0" x2={width} y1={(height / 3) * i} y2={(height / 3) * i} stroke="#ffffff10" strokeDasharray="4 6" />
                ))}
                <path d={`${line} L${width},${height} L0,${height} Z`} fill="url(#area)" />
                <path d={line} fill="none" stroke="#2dd4bf" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                {points.map(([x, y], i) => (
                    <circle key={i} cx={x} cy={y} r="5" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" vectorEffect="non-scaling-stroke" />
                ))}
            </svg>
            <div className="mt-2 flex justify-between text-xs text-slate-500">
                {monthlyInquiries.map((m) => (
                    <span key={m.month}>
                        {m.month} <span className="text-slate-300">{m.value}</span>
                    </span>
                ))}
            </div>
        </div>
    );
};

// ---- Donut chart (SVG) ----
const Donut = () => {
    const counts = INQUIRY_TYPES.map((type) => initialInquiries.filter((i) => i.type === type).length);
    const total = counts.reduce((a, b) => a + b, 0);
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const lengths = counts.map((count) => (count / total) * circumference);
    // Where each segment starts on the circle
    const starts = lengths.map((_, i) => lengths.slice(0, i).reduce((a, b) => a + b, 0));

    return (
        <div className="flex flex-col items-center gap-6">
            <div className="relative">
                <svg viewBox="0 0 160 160" className="h-44 w-44 -rotate-90">
                    <circle cx="80" cy="80" r={radius} fill="none" stroke="#ffffff0d" strokeWidth="18" />
                    {lengths.map((length, i) => (
                        <circle
                            key={i}
                            cx="80"
                            cy="80"
                            r={radius}
                            fill="none"
                            stroke={typeColors[i]}
                            strokeWidth="18"
                            strokeDasharray={`${Math.max(length - 3, 0)} ${circumference}`}
                            strokeDashoffset={-starts[i]}
                        />
                    ))}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-heading text-3xl font-semibold text-white">{total}</span>
                    <span className="text-xs text-slate-500">This month</span>
                </div>
            </div>
            <ul className="w-full space-y-2.5">
                {INQUIRY_TYPES.map((type, i) => (
                    <li key={type} className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 text-slate-300">
                            <span className="h-2.5 w-2.5 rounded-full" style={{ background: typeColors[i] }} />
                            {type}
                        </span>
                        <span className="text-slate-400">{Math.round((counts[i] / total) * 100)}%</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

const quickActions = [
    { label: "Add Product", icon: "box", path: "/dashboard/products" },
    { label: "Add Project", icon: "building", path: "/dashboard/projects" },
    { label: "Upload Media", icon: "upload", path: "/dashboard/media" },
    { label: "Edit FAQs", icon: "help", path: "/dashboard/faqs" },
];

const Overview = () => {
    return (
        <div className="space-y-6">
            <PageHeader title="Welcome back, Admin 👋" subtitle="Here's what's happening with Hasnain Lift today.">
                <Button variant="secondary" icon="upload">
                    Export Report
                </Button>
                <Button icon="plus">New Product</Button>
            </PageHeader>

            {/* Stat cards */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-5 transition hover:-translate-y-1 hover:border-white/20"
                    >
                        <div className={`pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-gradient-to-br ${stat.color} opacity-10 blur-2xl transition group-hover:opacity-25`} />
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-sm text-slate-400">{stat.label}</p>
                                <p className="mt-2 font-heading text-3xl font-semibold text-white">{stat.value}</p>
                            </div>
                            <span className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-lg`}>
                                <Icon name={stat.icon} className="h-5 w-5" />
                            </span>
                        </div>
                        <p className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
                            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 px-1.5 py-0.5 font-medium text-emerald-400">
                                <Icon name="trend" className="h-3 w-3" /> {stat.change}
                            </span>
                            vs last month
                        </p>
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div className="grid gap-6 xl:grid-cols-3">
                <Panel
                    title="Inquiries Overview"
                    className="xl:col-span-2"
                    action={
                        <div className="flex rounded-lg border border-white/10 p-0.5 text-xs">
                            {["7D", "30D", "6M", "1Y"].map((range) => (
                                <span key={range} className={`rounded-md px-2.5 py-1 ${range === "6M" ? "bg-amber-500 text-slate-950" : "text-slate-400"}`}>
                                    {range}
                                </span>
                            ))}
                        </div>
                    }
                >
                    <AreaChart />
                </Panel>
                <Panel title="Inquiry Types">
                    <Donut />
                </Panel>
            </div>

            {/* Recent inquiries + quick actions */}
            <div className="grid gap-6 xl:grid-cols-3">
                <Panel
                    title="Recent Inquiries"
                    className="xl:col-span-2"
                    bodyClassName="overflow-x-auto"
                    action={
                        <Link to="/dashboard/inquiries" className="flex items-center gap-1 text-sm text-amber-400 hover:text-amber-300">
                            View all <Icon name="arrow" className="h-4 w-4" />
                        </Link>
                    }
                >
                    <table className="w-full min-w-[640px] text-left text-sm">
                        <thead className="text-xs tracking-wider text-slate-500 uppercase">
                            <tr>
                                <th className="px-5 py-3 font-medium">Client</th>
                                <th className="px-5 py-3 font-medium">Type</th>
                                <th className="px-5 py-3 font-medium">Location</th>
                                <th className="px-5 py-3 font-medium">Date</th>
                                <th className="px-5 py-3 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {initialInquiries.slice(0, 6).map((item) => (
                                <tr key={item.id} className="transition hover:bg-white/[0.03]">
                                    <td className="px-5 py-3.5">
                                        <div className="flex items-center gap-3">
                                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white">
                                                {item.name.split(" ").map((n) => n[0]).join("")}
                                            </span>
                                            <div>
                                                <p className="font-medium text-white">{item.name}</p>
                                                <p className="text-xs text-slate-500">{item.company || "Individual"}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 py-3.5 text-slate-300">{item.type}</td>
                                    <td className="px-5 py-3.5 text-slate-400">{item.location}</td>
                                    <td className="px-5 py-3.5 text-slate-400">{formatDate(item.date)}</td>
                                    <td className="px-5 py-3.5">
                                        <Badge tone={STATUS_TONE[item.status]}>{item.status}</Badge>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Panel>

                <div className="space-y-6">
                    <Panel title="Quick Actions">
                        <div className="grid grid-cols-2 gap-3">
                            {quickActions.map((action) => (
                                <Link
                                    key={action.label}
                                    to={action.path}
                                    className="group flex flex-col items-center gap-2 rounded-xl border border-white/10 p-4 text-center text-sm text-slate-300 transition hover:-translate-y-0.5 hover:border-amber-400/50 hover:text-white"
                                >
                                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-500/10 text-teal-300 transition group-hover:bg-amber-500 group-hover:text-slate-950">
                                        <Icon name={action.icon} className="h-5 w-5" />
                                    </span>
                                    {action.label}
                                </Link>
                            ))}
                        </div>
                    </Panel>

                    <Panel title="Conversion Rate">
                        <p className="font-heading text-3xl font-semibold text-white">25.4%</p>
                        <p className="mt-1 text-sm text-slate-400">Inquiries turned into projects</p>
                        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                            <div className="h-full w-[25.4%] rounded-full bg-gradient-to-r from-teal-400 to-amber-400" />
                        </div>
                        <div className="mt-3 flex justify-between text-xs text-slate-500">
                            <span>Target 30%</span>
                            <span className="text-emerald-400">+3.1% this month</span>
                        </div>
                    </Panel>
                </div>
            </div>
        </div>
    );
};

export default Overview;
