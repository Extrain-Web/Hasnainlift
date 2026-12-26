import { useRef, useState } from "react";
import { uploadMedia } from "../context";
import Ico from "../icons";
import { Button, Spinner, inputClass } from "../ui";
import { ACCEPT, isEmbedVideo, isFileVideo } from "../utils";
import MediaPickerModal from "./MediaPickerModal";

const Preview = ({ type, value }) => {
    if (!value) {
        return (
            <div className="flex h-36 items-center justify-center rounded-xl border border-dashed border-white/15 bg-slate-950/40 text-sm text-slate-500">
                <Ico name={type} className="mr-2 h-5 w-5" /> No {type} selected
            </div>
        );
    }
    if (type === "image") {
        return (
            <div className="flex h-44 items-center justify-center overflow-hidden rounded-xl bg-[repeating-conic-gradient(#0f172a_0%_25%,#111c33_0%_50%)] bg-[length:16px_16px]">
                <img src={value} alt="Preview" className="max-h-full max-w-full object-contain" />
            </div>
        );
    }
    if (type === "file") {
        return (
            <a href={value} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl bg-slate-950/60 p-4 text-sm break-all text-amber-400 hover:underline">
                <Ico name="file" className="h-6 w-6 shrink-0" /> {value.split("/").pop()}
            </a>
        );
    }
    if (isEmbedVideo(value)) {
        return (
            <div className="flex items-center gap-3 rounded-xl bg-slate-950/60 p-4 text-sm text-slate-300">
                <Ico name="video" className="h-6 w-6 shrink-0 text-amber-400" />
                <span className="min-w-0">
                    Online video (YouTube / Vimeo) - it will play on the website.{" "}
                    <a href={value} target="_blank" rel="noreferrer" className="break-all text-amber-400 hover:underline">
                        Open link
                    </a>
                </span>
            </div>
        );
    }
    return isFileVideo(value) || value.startsWith("/") ? (
        <video src={value} controls preload="metadata" className="max-h-56 w-full rounded-xl bg-black" />
    ) : (
        <div className="rounded-xl bg-slate-950/60 p-4 text-sm text-slate-400">Preview is not available for this link.</div>
    );
};

const MediaField = ({ field, value, onChange, id }) => {
    const type = field.type; // "image" | "video" | "file" (PDF)
    const fileRef = useRef(null);
    const [picker, setPicker] = useState(false);
    const [progress, setProgress] = useState(null);
    const [error, setError] = useState("");

    const upload = async (file) => {
        setError("");
        setProgress(0);
        try {
            const item = await uploadMedia(file, setProgress);
            onChange(item.url);
        } catch (e) {
            setError(e.message);
        }
        setProgress(null);
    };

    return (
        <div className="space-y-3">
            <Preview type={type} value={value} />
            <div className="flex flex-wrap gap-2">
                <Button variant="secondary" size="sm" icon="upload" loading={progress !== null} onClick={() => fileRef.current?.click()}>
                    {progress !== null ? `Uploading ${progress}%` : "Upload"}
                </Button>
                <Button variant="secondary" size="sm" icon="image" onClick={() => setPicker(true)}>
                    Choose from library
                </Button>
                {value && (
                    <Button variant="ghost" size="sm" icon="close" onClick={() => onChange("")}>
                        Remove
                    </Button>
                )}
                {progress !== null && <Spinner className="h-4 w-4 self-center text-amber-400" />}
                <input
                    ref={fileRef}
                    type="file"
                    hidden
                    accept={ACCEPT[type]}
                    aria-label={`Upload ${type}`}
                    onChange={(e) => {
                        if (e.target.files?.[0]) upload(e.target.files[0]);
                        e.target.value = "";
                    }}
                />
            </div>
            <input
                id={id}
                type="text"
                inputMode="url"
                value={value || ""}
                onChange={(e) => onChange(e.target.value.trim())}
                placeholder={type === "video" ? "Paste a video URL or YouTube / Vimeo link" : type === "file" ? "PDF link" : "Image URL"}
                className={inputClass}
            />
            {error && (
                <p role="alert" className="text-xs text-red-300">
                    {error}
                </p>
            )}
            <MediaPickerModal open={picker} onClose={() => setPicker(false)} type={type} onSelect={(m) => onChange(m.url)} />
        </div>
    );
};

export default MediaField;
