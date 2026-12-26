import { useMemo, useState } from "react";
import api from "../../../lib/api";
import MediaThumb from "../MediaThumb";
import Uploader from "../Uploader";
import { useFetch, useToast } from "../context";
import Ico from "../icons";
import { ConfirmDialog, EmptyState, ErrorBanner, IconButton, PageHeader, Panel, Skeleton } from "../ui";
import { errorMessage, fmtSize, relTime } from "../utils";

const tabs = [
    ["all", "All"],
    ["image", "Images"],
    ["video", "Videos"],
    ["file", "Files"],
];

const MediaLibrary = () => {
    const { data, error, loading, reload, setData } = useFetch("/api/admin/media");
    const toast = useToast();
    const [tab, setTab] = useState("all");
    const [del, setDel] = useState(null);
    const [busy, setBusy] = useState(false);
    const [copied, setCopied] = useState(null);

    const items = useMemo(() => (data || []).filter((m) => tab === "all" || m.type === tab), [data, tab]);

    const copy = async (m) => {
        const full = new URL(m.url, window.location.origin).href;
        try {
            await navigator.clipboard.writeText(full);
            setCopied(m.id);
            setTimeout(() => setCopied(null), 1500);
            toast("URL copied");
        } catch {
            toast("Could not copy - copy it manually: " + full, "error");
        }
    };

    const remove = async () => {
        setBusy(true);
        try {
            await api(`/api/admin/media/${del.id}`, { method: "DELETE" });
            setData((d) => d.filter((m) => m.id !== del.id));
            setDel(null);
            toast("File deleted");
        } catch (e) {
            toast(errorMessage(e), "error");
        }
        setBusy(false);
    };

    return (
        <>
            <PageHeader title="Media Library" subtitle="Upload photos, videos and brochures, then use them anywhere on the website." />
            {error && <ErrorBanner error={error} onRetry={reload} />}

            <Panel title="Upload files">
                <Uploader onUploaded={(item) => setData((d) => [item, ...(d || [])])} />
            </Panel>

            <Panel
                bodyClassName="p-5"
                title={`Library (${data?.length ?? 0})`}
                action={
                    <div className="flex gap-1 rounded-xl bg-slate-950/60 p-1" role="tablist" aria-label="Filter media">
                        {tabs.map(([id, label]) => (
                            <button
                                key={id}
                                type="button"
                                role="tab"
                                aria-selected={tab === id}
                                onClick={() => setTab(id)}
                                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${tab === id ? "bg-amber-500 text-slate-950" : "text-slate-300 hover:bg-white/5"}`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                }
            >
                {loading && !data ? (
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                            <Skeleton key={i} className="aspect-square h-auto" />
                        ))}
                    </div>
                ) : !items.length ? (
                    <EmptyState icon="image" title="Nothing here yet" text={data?.length ? "No files of this type." : "Upload your first file using the box above."} />
                ) : (
                    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {items.map((m) => (
                            <li key={m.id} className="group overflow-hidden rounded-xl border border-white/10 bg-slate-900">
                                <MediaThumb item={m} />
                                <div className="p-3">
                                    <p className="truncate text-sm font-medium text-white" title={m.name}>
                                        {m.name}
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        {fmtSize(m.size)} - {relTime(m.created_at)}
                                    </p>
                                    <div className="mt-2 flex items-center gap-1">
                                        <IconButton icon={copied === m.id ? "check" : "copy"} label="Copy URL" onClick={() => copy(m)} />
                                        <a
                                            href={m.url}
                                            target="_blank"
                                            rel="noreferrer"
                                            aria-label="Open file"
                                            title="Open file"
                                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white"
                                        >
                                            <Ico name="external" />
                                        </a>
                                        <span className="flex-1" />
                                        <IconButton icon="trash" tone="danger" label="Delete" onClick={() => setDel(m)} />
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </Panel>

            <ConfirmDialog
                open={!!del}
                title="Delete this file?"
                message={`"${del?.name}" will be removed. If it is used on a page, that spot will show a broken file until you change it.`}
                loading={busy}
                onConfirm={remove}
                onCancel={() => setDel(null)}
            />
        </>
    );
};

export default MediaLibrary;
