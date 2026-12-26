import { Link } from "react-router";
import { useFetch } from "../context";
import Ico from "../icons";
import { Badge, ErrorBanner, Panel, PageHeader, Skeleton, EmptyState } from "../ui";
import { STATUSES, relTime, statusTone } from "../utils";

const Stat = ({ label, value, icon, tone }) => (
    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
        <div className="flex items-center justify-between">
            <p className="text-sm text-slate-400">{label}</p>
            <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${tone}`}>
                <Ico name={icon} className="h-4.5 w-4.5" />
            </span>
        </div>
        <p className="mt-3 text-3xl font-semibold text-white">{value ?? <Skeleton className="h-8 w-16" />}</p>
    </div>
);

const barColor = { New: "bg-amber-400", Contacted: "bg-sky-400", Quoted: "bg-teal-400", Won: "bg-emerald-400", Lost: "bg-red-400" };

const Overview = () => {
    const { data, error, loading, reload } = useFetch("/api/admin/stats");
    const monthly = data?.monthly || [];
    const max = Math.max(1, ...monthly.map((m) => m.value));
    const total = data?.total || 0;

    return (
        <>
            <PageHeader title="Overview" subtitle="A quick look at your website inquiries and shortcuts to common tasks." />
            {error && <ErrorBanner error={error} onRetry={reload} />}

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <Stat label="Total inquiries" value={loading && !data ? null : data?.total ?? 0} icon="inbox" tone="bg-teal-500/10 text-teal-300" />
                <Stat label="New" value={loading && !data ? null : data?.new ?? 0} icon="alert" tone="bg-amber-500/10 text-amber-300" />
                <Stat label="Quoted" value={loading && !data ? null : data?.byStatus?.Quoted ?? 0} icon="file" tone="bg-sky-500/10 text-sky-300" />
                <Stat label="Won" value={loading && !data ? null : data?.byStatus?.Won ?? 0} icon="check" tone="bg-emerald-500/10 text-emerald-300" />
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <Panel title="Inquiries - last 6 months" className="lg:col-span-2">
                    {loading && !data ? (
                        <Skeleton className="h-52" />
                    ) : (
                        <div className="flex h-56 items-end gap-3 sm:gap-5" role="img" aria-label="Monthly inquiries bar chart">
                            {monthly.map((m) => (
                                <div key={m.month} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                                    <span className="text-xs font-medium text-slate-300">{m.value}</span>
                                    <div
                                        className="w-full max-w-14 rounded-t-lg bg-gradient-to-t from-teal-600 to-teal-300 transition-all"
                                        style={{ height: `${Math.max(4, (m.value / max) * 100)}%` }}
                                    />
                                    <span className="text-xs text-slate-500">{m.month}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </Panel>

                <Panel title="Status breakdown">
                    <ul className="space-y-4">
                        {STATUSES.map((s) => {
                            const n = data?.byStatus?.[s] ?? 0;
                            return (
                                <li key={s}>
                                    <div className="mb-1.5 flex justify-between text-sm">
                                        <span className="text-slate-300">{s}</span>
                                        <span className="text-slate-400">{n}</span>
                                    </div>
                                    <div className="h-2 overflow-hidden rounded-full bg-white/5">
                                        <div className={`h-full rounded-full ${barColor[s]}`} style={{ width: `${total ? (n / total) * 100 : 0}%` }} />
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </Panel>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <Panel
                    title="Recent inquiries"
                    className="lg:col-span-2"
                    bodyClassName=""
                    action={
                        <Link to="/admin/inquiries" className="text-sm text-amber-400 hover:text-amber-300">
                            View all
                        </Link>
                    }
                >
                    {loading && !data ? (
                        <div className="space-y-3 p-5">
                            {[0, 1, 2].map((i) => (
                                <Skeleton key={i} className="h-12" />
                            ))}
                        </div>
                    ) : data?.recent?.length ? (
                        <ul className="divide-y divide-white/5">
                            {data.recent.map((q) => (
                                <li key={q.id}>
                                    <Link to="/admin/inquiries" className="flex items-center gap-3 px-5 py-3.5 hover:bg-white/5">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/5 text-sm font-semibold text-slate-300 uppercase">
                                            {q.name?.[0]}
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block truncate text-sm font-medium text-white">{q.name}</span>
                                            <span className="block truncate text-xs text-slate-400">
                                                {q.inquiry_type || "Inquiry"} - {relTime(q.created_at)}
                                            </span>
                                        </span>
                                        <Badge tone={statusTone[q.status]}>{q.status}</Badge>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <EmptyState title="No inquiries yet" text="New messages from the contact form will appear here." />
                    )}
                </Panel>

                <div className="space-y-4">
                    {[
                        { to: "/admin/pages/home", icon: "pages", title: "Edit Home Page", text: "Update headings, text and images." },
                        { to: "/admin/media", icon: "upload", title: "Upload Media", text: "Add photos, videos and brochures." },
                        { to: "/admin/inquiries", icon: "inbox", title: "View Inquiries", text: "Follow up with new customers." },
                    ].map((a) => (
                        <Link
                            key={a.to}
                            to={a.to}
                            className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-4 transition hover:border-amber-400/40 hover:bg-slate-900"
                        >
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-300">
                                <Ico name={a.icon} className="h-5 w-5" />
                            </span>
                            <span className="flex-1">
                                <span className="block font-medium text-white">{a.title}</span>
                                <span className="block text-xs text-slate-400">{a.text}</span>
                            </span>
                            <Ico name="right" className="h-4 w-4 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-amber-300" />
                        </Link>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Overview;
