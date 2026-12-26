import Ico from "./icons";

// Square preview for a media item: image thumbnail, video frame or file icon
const MediaThumb = ({ item, className = "" }) => (
    <div className={`relative aspect-square overflow-hidden bg-slate-950 ${className}`}>
        {item.type === "image" ? (
            <img src={item.url} alt={item.name} loading="lazy" className="h-full w-full object-cover" />
        ) : item.type === "video" ? (
            <>
                <video src={`${item.url}#t=0.5`} preload="metadata" muted className="h-full w-full object-cover" />
                <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-white">
                    <Ico name="video" className="h-8 w-8" />
                </span>
            </>
        ) : (
            <span className="flex h-full w-full flex-col items-center justify-center gap-1 text-slate-400">
                <Ico name="file" className="h-9 w-9" />
                <span className="text-[10px] tracking-wider uppercase">{item.name.split(".").pop()}</span>
            </span>
        )}
    </div>
);

export default MediaThumb;
