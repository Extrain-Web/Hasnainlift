// Renders a video from a link or an uploaded file.
//  - YouTube / Vimeo link  -> responsive iframe
//  - .mp4 / .webm / .ogg (also files under /uploads/) -> <video>
//  - empty -> nothing
// background=true makes it a silent, looping, auto-playing cover video (for hero banners).

const youtubeId = (url) => {
    const match = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/i);
    return match ? match[1] : null;
};

const vimeoId = (url) => {
    const match = url.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
    return match ? match[1] : null;
};

const isFile = (url) => /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url) || url.includes("/uploads/");

const MediaEmbed = ({ url, title = "Video", poster, background = false, autoplay = true, className = "" }) => {
    const src = String(url ?? "").trim();
    if (!src) return null;

    const yt = youtubeId(src);
    const vm = vimeoId(src);

    if (yt || vm) {
        let embed;
        if (yt) {
            embed = `https://www.youtube.com/embed/${yt}`;
            embed += background
                ? `?autoplay=1&mute=1&loop=1&playlist=${yt}&controls=0&playsinline=1&modestbranding=1&rel=0`
                : `?rel=0${autoplay ? "&autoplay=1" : ""}`;
        } else {
            embed = `https://player.vimeo.com/video/${vm}`;
            embed += background ? "?autoplay=1&muted=1&loop=1&background=1" : autoplay ? "?autoplay=1" : "";
        }

        if (background) {
            return (
                <iframe
                    title={title}
                    src={embed}
                    allow="autoplay; fullscreen; picture-in-picture"
                    tabIndex={-1}
                    className={`pointer-events-none absolute top-1/2 left-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 border-0 ${className}`}
                />
            );
        }
        return (
            <div className={`relative aspect-video w-full overflow-hidden rounded-2xl bg-black ${className}`}>
                <iframe
                    title={title}
                    src={embed}
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full border-0"
                />
            </div>
        );
    }

    if (isFile(src)) {
        if (background) {
            return (
                <video
                    src={src}
                    poster={poster || undefined}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className={`absolute inset-0 h-full w-full scale-105 object-cover ${className}`}
                />
            );
        }
        return (
            <video
                src={src}
                poster={poster || undefined}
                controls
                autoPlay={autoplay}
                playsInline
                className={`max-h-[80vh] w-full rounded-2xl bg-black ${className}`}
            />
        );
    }

    return null;
};

export default MediaEmbed;
