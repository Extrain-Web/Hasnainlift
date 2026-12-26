import { useMemo, useState } from "react";
import { useOutletContext } from "react-router";
import api from "../../../lib/api";
import { useFetch, useToast } from "../context";
import Ico from "../icons";
import { Badge, Button, ConfirmDialog, EmptyState, ErrorBanner, Modal, PageHeader, Panel, Skeleton, inputClass } from "../ui";
import { STATUSES, errorMessage, fmtDate, relTime, statusTone } from "../utils";

const Row = ({ label, children }) =>
    children ? (
        <div>
            <dt className="text-xs tracking-wide text-slate-500 uppercase">{label}</dt>
            <dd className="mt-0.5 text-sm break-words text-slate-200">{children}</dd>
        </div>
    ) : null;

const Inquiries = () => {
    const { data, error, loading, reload, setData } = useFetch("/api/admin/inquiries");
    const { refreshBadge } = useOutletContext() || {};
    const toast = useToast();
    const [q, setQ] = useState("");
    const [filter, setFilter] = useState("All");
    const [selectedId, setSelectedId] = useState(null);
    const [confirm, setConfirm] = useState(false);
    const [busy, setBusy] = useState(false);

    const list = useMemo(() => {
        const term = q.trim().toLowerCase();
        return (data || []).filter((i) => {
            if (filter !== "All" && i.status !== filter) return false;
            if (!term) return true;
            return [i.name, i.email, i.phone, i.company, i.reference, i.location, i.message, i.inquiry_type].some((v) => String(v || "").toLowerCase().includes(term));
        });
    }, [data, q, filter]);

    const selected = (data || []).find((i) => i.id === selectedId);

    const setStatus = async (status) => {
        if (!selected || selected.status === status) return;
        try {
            const updated = await api(`/api/admin/inquiries/${selected.id}`, { method: "PATCH", body: { status } });
            setData((d) => d.map((i) => (i.id === selected.id ? { ...i, ...updated } : i)));
            refreshBadge?.();
            toast(`Marked as ${status}`);
        } catch (e) {
            toast(errorMessage(e), "error");
        }
    };

    const remove = async () => {
        setBusy(true);
        try {
            await api(`/api/admin/inquiries/${selected.id}`, { method: "DELETE" });
            setData((d) => d.filter((i) => i.id !== selected.id));
            setConfirm(false);
            setSelectedId(null);
            refreshBadge?.();
            toast("Inquiry deleted");
        } catch (e) {
            toast(errorMessage(e), "error");
        }
        setBusy(false);
    };

    return (
        <>
            <PageHeader title="Inquiries" subtitle={`${data?.length ?? 0} total messages from the website contact form.`} />
            {error && <ErrorBanner error={error} onRetry={reload} />}

            <Panel bodyClassName="">
                <div className="flex flex-col gap-3 border-b border-white/5 p-4 sm:flex-row">
                    <div className="relative flex-1">
                        <Ico name="search" className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
                        <input
                            type="search"
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="Search name, phone, email, message..."
                            aria-label="Search inquiries"
                            className={`${inputClass} pl-10`}
                        />
                    </div>
                    <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by status" className={`${inputClass} sm:w-44`}>
                        <option>All</option>
                        {STATUSES.map((s) => (
                            <option key={s}>{s}</option>
                        ))}
                    </select>
                </div>

                {loading && !data ? (
                    <div className="space-y-3 p-5">
                        {[0, 1, 2, 3].map((i) => (
                            <Skeleton key={i} className="h-14" />
                        ))}
                    </div>
                ) : !list.length ? (
                    <EmptyState
                        title={data?.length ? "No matching inquiries" : "No inquiries yet"}
                        text={data?.length ? "Try a different search or status filter." : "Messages sent through the contact form will show up here."}
                    />
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="text-xs tracking-wide text-slate-500 uppercase">
                                <tr>
                                    <th className="px-5 py-3 font-medium">Customer</th>
                                    <th className="hidden px-3 py-3 font-medium md:table-cell">Type</th>
                                    <th className="hidden px-3 py-3 font-medium lg:table-cell">Location</th>
                                    <th className="px-3 py-3 font-medium">Status</th>
                                    <th className="hidden px-5 py-3 font-medium sm:table-cell">Received</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {list.map((i) => (
                                    <tr key={i.id} className="cursor-pointer hover:bg-white/5" onClick={() => setSelectedId(i.id)}>
                                        <td className="px-5 py-3.5">
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setSelectedId(i.id);
                                                }}
                                                className="text-left focus:outline-none focus-visible:underline"
                                            >
                                                <span className="block font-medium text-white">{i.name}</span>
                                                <span className="block text-xs text-slate-400">{i.phone || i.email}</span>
                                            </button>
                                        </td>
                                        <td className="hidden px-3 py-3.5 text-slate-300 md:table-cell">{i.inquiry_type || "-"}</td>
                                        <td className="hidden px-3 py-3.5 text-slate-300 lg:table-cell">{i.location || "-"}</td>
                                        <td className="px-3 py-3.5">
                                            <Badge tone={statusTone[i.status]}>{i.status}</Badge>
                                        </td>
                                        <td className="hidden px-5 py-3.5 text-slate-400 sm:table-cell" title={fmtDate(i.created_at)}>
                                            {relTime(i.created_at)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </Panel>

            <Modal open={!!selected} onClose={() => setSelectedId(null)} title={selected ? selected.name : ""} side>
                {selected && (
                    <div className="space-y-6">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                            <Badge tone={statusTone[selected.status]}>{selected.status}</Badge>
                            <span>Ref {selected.reference}</span>
                            <span title={fmtDate(selected.created_at)}>- {relTime(selected.created_at)}</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {selected.phone && (
                                <a href={`tel:${selected.phone}`} className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-3.5 py-2 text-sm text-slate-200 hover:bg-white/5">
                                    <Ico name="phone" /> Call
                                </a>
                            )}
                            {selected.email && (
                                <a href={`mailto:${selected.email}`} className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-3.5 py-2 text-sm text-slate-200 hover:bg-white/5">
                                    <Ico name="mail" /> Email
                                </a>
                            )}
                        </div>
                        <dl className="grid grid-cols-2 gap-4">
                            <Row label="Phone">{selected.phone}</Row>
                            <Row label="Email">{selected.email}</Row>
                            <Row label="Company">{selected.company}</Row>
                            <Row label="Inquiry type">{selected.inquiry_type}</Row>
                            <Row label="Building type">{selected.building_type}</Row>
                            <Row label="Location">{selected.location}</Row>
                            <Row label="Floors">{selected.floors}</Row>
                            <Row label="Lifts needed">{selected.lifts}</Row>
                        </dl>
                        <div>
                            <p className="mb-1.5 text-xs tracking-wide text-slate-500 uppercase">Message</p>
                            <p className="rounded-xl bg-slate-950/60 p-4 text-sm leading-relaxed whitespace-pre-wrap text-slate-200">{selected.message || "No message."}</p>
                        </div>
                        <div>
                            <p className="mb-2 text-xs tracking-wide text-slate-500 uppercase">Status</p>
                            <div className="flex flex-wrap gap-2" role="group" aria-label="Change status">
                                {STATUSES.map((s) => (
                                    <button
                                        key={s}
                                        type="button"
                                        aria-pressed={selected.status === s}
                                        onClick={() => setStatus(s)}
                                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium ring-1 transition ${
                                            selected.status === s ? "bg-amber-500 text-slate-950 ring-amber-500" : "text-slate-300 ring-white/15 hover:bg-white/5"
                                        }`}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <Button variant="danger" icon="trash" onClick={() => setConfirm(true)}>
                            Delete inquiry
                        </Button>
                    </div>
                )}
            </Modal>

            <ConfirmDialog
                open={confirm}
                title="Delete this inquiry?"
                message="This permanently removes the inquiry. This cannot be undone."
                loading={busy}
                onConfirm={remove}
                onCancel={() => setConfirm(false)}
            />
        </>
    );
};

export default Inquiries;
