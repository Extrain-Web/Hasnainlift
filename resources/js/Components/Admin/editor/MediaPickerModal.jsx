import { useMemo } from "react";
import MediaThumb from "../MediaThumb";
import Uploader from "../Uploader";
import { useFetch } from "../context";
import { EmptyState, ErrorBanner, Modal, Skeleton } from "../ui";
import { ACCEPT, fmtSize } from "../utils";

const Body = ({ type, onSelect }) => {
    const { data, error, loading, reload, setData } = useFetch("/api/admin/media");
    const items = useMemo(() => (data || []).filter((m) => !type || m.type === type), [data, type]);
    const noun = type === "image" ? "images" : type === "video" ? "videos" : "files";

    return (
        <div className="space-y-5">
            <Uploader compact multiple={false} accept={ACCEPT[type] || ACCEPT.all} onUploaded={(item) => (type && item.type !== type ? setData((d) => [item, ...(d || [])]) : onSelect(item))} />
            {error && <ErrorBanner error={error} onRetry={reload} />}
            {loading && !data ? (
                <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                        <Skeleton key={i} className="aspect-square h-auto" />
                    ))}
                </div>
            ) : !items.length ? (
                <EmptyState icon="image" title={`No ${noun} yet`} text="Upload one above and it will be selected automatically." />
            ) : (
                <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                    {items.map((m) => (
                        <li key={m.id}>
                            <button
                                type="button"
                                onClick={() => onSelect(m)}
                                className="group block w-full overflow-hidden rounded-xl border border-white/10 bg-slate-900 text-left transition hover:border-amber-400/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                            >
                                <MediaThumb item={m} />
                                <span className="block truncate px-2 pt-1.5 text-xs text-slate-200">{m.name}</span>
                                <span className="block px-2 pb-1.5 text-[11px] text-slate-500">{fmtSize(m.size)}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

// Pick an item from the media library (optionally filtered by type)
const MediaPickerModal = ({ open, onClose, type, onSelect }) => (
    <Modal open={open} onClose={onClose} size="lg" title={type ? `Choose ${type === "image" ? "an image" : type === "video" ? "a video" : "a file"}` : "Choose media"}>
        <Body
            type={type}
            onSelect={(m) => {
                onSelect(m);
                onClose();
            }}
        />
    </Modal>
);

export default MediaPickerModal;
