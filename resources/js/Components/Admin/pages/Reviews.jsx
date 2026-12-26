import { useState } from "react";
import { useOutletContext } from "react-router";
import api from "../../../lib/api";
import { useFetch, useToast } from "../context";
import { Badge, Button, ConfirmDialog, EmptyState, ErrorBanner, Label, PageHeader, Panel, Skeleton, inputClass } from "../ui";
import Stars from "../../Shared/Stars";
import { errorMessage, fmtDate } from "../utils";

const TONES = { Pending: "amber", Approved: "teal", Hidden: "slate" };
const FILTERS = ["All", "Pending", "Approved", "Hidden"];

const Reviews = () => {
    const toast = useToast();
    const { refreshBadge } = useOutletContext();
    const { data, error, loading, reload } = useFetch("/api/admin/reviews");
    const [filter, setFilter] = useState("All");
    const [busy, setBusy] = useState(null);
    const [target, setTarget] = useState(null);
    const [adding, setAdding] = useState(false);

    const reviews = Array.isArray(data) ? data : [];
    const visible = reviews.filter((r) => filter === "All" || r.status === filter);

    // Runs one API call, then refreshes the list and the number in the sidebar
    const run = async (id, message, call) => {
        setBusy(id);
        try {
            await call();
            toast(message);
            reload();
            refreshBadge();
            return true;
        } catch (err) {
            toast(errorMessage(err), "error");
            return false;
        } finally {
            setBusy(null);
        }
    };

    const setStatus = (r, status) =>
        run(r.id, status === "Approved" ? "Review is now on the website" : "Review hidden", () => api(`/api/admin/reviews/${r.id}`, { method: "PATCH", body: { status } }));

    const remove = async () => {
        await run(target.id, "Review deleted", () => api(`/api/admin/reviews/${target.id}`, { method: "DELETE" }));
        setTarget(null);
    };

    const add = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const body = { ...Object.fromEntries(new FormData(form)), status: "Approved" };
        if (await run("new", "Review added", () => api("/api/admin/reviews", { method: "POST", body }))) setAdding(false);
    };

    return (
        <>
            <PageHeader title="Reviews" subtitle="Customers send these from the website. Only approved reviews are shown." />

            <div className="flex flex-wrap items-center gap-2">
                {FILTERS.map((name) => (
                    <Button key={name} size="sm" variant={filter === name ? "primary" : "secondary"} aria-pressed={filter === name} onClick={() => setFilter(name)}>
                        {name} ({name === "All" ? reviews.length : reviews.filter((r) => r.status === name).length})
                    </Button>
                ))}
                <Button size="sm" variant="secondary" icon="plus" className="ml-auto" onClick={() => setAdding((v) => !v)} aria-expanded={adding}>
                    Add review
                </Button>
            </div>

            {adding && (
                <Panel title="Add a customer's review">
                    <form onSubmit={add} className="grid gap-4 sm:grid-cols-3">
                        <div>
                            <Label htmlFor="r-name">Customer name</Label>
                            <input id="r-name" name="name" required maxLength={120} className={inputClass} />
                        </div>
                        <div>
                            <Label htmlFor="r-company">Company or building</Label>
                            <input id="r-company" name="company" maxLength={190} className={inputClass} />
                        </div>
                        <div>
                            <Label htmlFor="r-rating">Stars</Label>
                            <select id="r-rating" name="rating" defaultValue="5" className={inputClass}>
                                {[5, 4, 3, 2, 1].map((n) => (
                                    <option key={n}>{n}</option>
                                ))}
                            </select>
                        </div>
                        <div className="sm:col-span-3">
                            <Label htmlFor="r-message">What the customer said</Label>
                            <textarea id="r-message" name="message" required maxLength={1000} rows={3} className={inputClass} />
                        </div>
                        <div className="sm:col-span-3">
                            <Button type="submit" loading={busy === "new"}>
                                Add to website
                            </Button>
                        </div>
                    </form>
                </Panel>
            )}

            <Panel bodyClassName="">
                {error ? (
                    <div className="p-5">
                        <ErrorBanner error={error} onRetry={reload} />
                    </div>
                ) : loading && !data ? (
                    <div className="space-y-3 p-5">
                        <Skeleton className="h-20" />
                        <Skeleton className="h-20" />
                    </div>
                ) : !visible.length ? (
                    <EmptyState icon="star" title="No reviews here" text="New reviews from the website wait here until you approve them." />
                ) : (
                    <ul className="divide-y divide-white/5">
                        {visible.map((r) => (
                            <li key={r.id} className="space-y-3 px-5 py-4">
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                    <Stars value={r.rating} />
                                    <span className="font-medium break-words text-white">{r.name}</span>
                                    {r.company && <span className="text-sm break-words text-slate-400">{r.company}</span>}
                                    <Badge tone={TONES[r.status]}>{r.status}</Badge>
                                    <span className="text-xs text-slate-500">{fmtDate(r.created_at)}</span>
                                </div>
                                <p className="text-sm leading-relaxed break-words whitespace-pre-line text-slate-300">{r.message}</p>
                                <div className="flex flex-wrap gap-2">
                                    {r.status !== "Approved" && (
                                        <Button size="sm" icon="check" loading={busy === r.id} onClick={() => setStatus(r, "Approved")}>
                                            Approve
                                        </Button>
                                    )}
                                    {r.status !== "Hidden" && (
                                        <Button size="sm" variant="secondary" icon="eyeOff" disabled={busy === r.id} onClick={() => setStatus(r, "Hidden")}>
                                            Hide
                                        </Button>
                                    )}
                                    <Button size="sm" variant="danger" icon="trash" onClick={() => setTarget(r)}>
                                        Delete
                                    </Button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </Panel>

            <ConfirmDialog
                open={!!target}
                title="Delete this review?"
                message={`The review from ${target?.name} will be removed for good. Use Hide if you may want it back.`}
                loading={busy === target?.id && !!target}
                onConfirm={remove}
                onCancel={() => setTarget(null)}
            />
        </>
    );
};

export default Reviews;
