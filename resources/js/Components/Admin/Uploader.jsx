import { useRef, useState } from "react";
import { uploadMedia } from "./context";
import Ico from "./icons";
import { Spinner } from "./ui";
import { ACCEPT, uid } from "./utils";

// Drag & drop / click-to-browse uploader with per-file progress. Calls onUploaded(item) per finished file.
const Uploader = ({ onUploaded, accept = ACCEPT.all, multiple = true, compact = false }) => {
    const inputRef = useRef(null);
    const [over, setOver] = useState(false);
    const [jobs, setJobs] = useState([]);

    const patch = (id, change) => setJobs((j) => j.map((x) => (x.id === id ? { ...x, ...change } : x)));

    const run = async (files) => {
        const list = [...files].slice(0, multiple ? files.length : 1);
        const added = list.map((f) => ({ id: uid(), name: f.name, progress: 0, error: "", done: false, file: f }));
        setJobs((j) => [...added, ...j].slice(0, 12));
        for (const job of added) {
            try {
                const item = await uploadMedia(job.file, (p) => patch(job.id, { progress: p }));
                patch(job.id, { progress: 100, done: true });
                onUploaded?.(item);
                setTimeout(() => setJobs((j) => j.filter((x) => x.id !== job.id)), 2500);
            } catch (e) {
                patch(job.id, { error: e.message || "Upload failed." });
            }
        }
    };

    const pick = (e) => {
        if (e.target.files?.length) run(e.target.files);
        e.target.value = "";
    };

    return (
        <div>
            <div
                onDragOver={(e) => {
                    e.preventDefault();
                    setOver(true);
                }}
                onDragLeave={() => setOver(false)}
                onDrop={(e) => {
                    e.preventDefault();
                    setOver(false);
                    if (e.dataTransfer.files?.length) run(e.dataTransfer.files);
                }}
                className={`flex flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed text-center transition ${
                    compact ? "px-4 py-5" : "px-6 py-9"
                } ${over ? "border-amber-400 bg-amber-500/10" : "border-white/15 bg-slate-950/40 hover:border-white/30"}`}
            >
                <Ico name="upload" className="h-6 w-6 text-slate-400" />
                <p className="text-sm text-slate-300">
                    Drag files here or{" "}
                    <button type="button" onClick={() => inputRef.current?.click()} className="font-medium text-amber-400 hover:text-amber-300 focus:underline focus:outline-none">
                        browse
                    </button>
                </p>
                <p className="text-xs text-slate-500">Images up to 8 MB, videos up to 100 MB, PDFs up to 20 MB</p>
                <input ref={inputRef} type="file" hidden accept={accept} multiple={multiple} onChange={pick} aria-label="Choose files to upload" />
            </div>
            {jobs.length > 0 && (
                <ul className="mt-3 space-y-2" aria-live="polite">
                    {jobs.map((j) => (
                        <li key={j.id} className="rounded-xl bg-slate-950/60 px-3.5 py-2.5 text-sm">
                            <div className="flex items-center gap-2">
                                <span className="min-w-0 flex-1 truncate text-slate-200">{j.name}</span>
                                {j.error ? (
                                    <button type="button" onClick={() => setJobs((x) => x.filter((y) => y.id !== j.id))} className="text-xs text-slate-400 hover:text-white">
                                        Dismiss
                                    </button>
                                ) : j.done ? (
                                    <Ico name="check" className="h-4 w-4 text-emerald-400" />
                                ) : (
                                    <>
                                        <span className="text-xs text-slate-400">{j.progress}%</span>
                                        <Spinner className="h-3.5 w-3.5 text-amber-400" />
                                    </>
                                )}
                            </div>
                            {j.error ? (
                                <p role="alert" className="mt-1 text-xs text-red-300">
                                    {j.error}
                                </p>
                            ) : (
                                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/5">
                                    <div className="h-full rounded-full bg-amber-400 transition-all" style={{ width: `${j.progress}%` }} />
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Uploader;
