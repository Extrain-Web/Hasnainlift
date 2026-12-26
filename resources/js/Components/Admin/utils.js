export const STATUSES = ["New", "Contacted", "Quoted", "Won", "Lost"];
export const statusTone = { New: "amber", Contacted: "sky", Quoted: "teal", Won: "green", Lost: "red" };

// public page for each schema group (used by "View this page")
export const groupPath = { home: "/", about: "/about", products: "/products", services: "/services", drawings: "/drawings", projects: "/projects", media: "/media", contact: "/contact", global: "/" };

export function deepEqual(a, b) {
    if (a === b) return true;
    if (a == null || b == null || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    const ka = Object.keys(a);
    const kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    return ka.every((k) => deepEqual(a[k], b[k]));
}

export const clone = (v) => (v === undefined ? v : JSON.parse(JSON.stringify(v)));

let counter = 0;
export const uid = () => `t${Date.now().toString(36)}${(counter++).toString(36)}`;

export function relTime(value) {
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return "";
    const s = Math.round((Date.now() - d.getTime()) / 1000);
    if (s < 45) return "just now";
    const units = [
        [60, "minute"],
        [3600, "hour"],
        [86400, "day"],
        [2592000, "month"],
        [31536000, "year"],
    ];
    if (s < 3600) return `${Math.round(s / 60)} min ago`;
    if (s < 86400) return `${Math.round(s / 3600)} hr ago`;
    if (s < 2592000) {
        const n = Math.round(s / 86400);
        return `${n} day${n > 1 ? "s" : ""} ago`;
    }
    const [div, name] = s < 31536000 ? units[3] : units[4];
    const n = Math.round(s / div);
    return `${n} ${name}${n > 1 ? "s" : ""} ago`;
}

export const fmtDate = (value) => {
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? "" : d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
};

export function fmtSize(bytes) {
    if (bytes == null) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1048576) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / 1048576).toFixed(1)} MB`;
}

export const isEmbedVideo = (url) => /(youtube\.com|youtu\.be|vimeo\.com)/i.test(url || "");
export const isFileVideo = (url) => /\.(mp4|webm|ogg|mov)(\?|#|$)/i.test(url || "");

export function errorMessage(err) {
    if (err?.errors) {
        const first = Object.values(err.errors)[0];
        if (Array.isArray(first) && first[0]) return first[0];
    }
    return err?.message || "Something went wrong.";
}
export const ACCEPT = { image: "image/*", video: "video/mp4,video/webm,video/quicktime", file: "application/pdf", all: "image/*,video/mp4,video/webm,video/quicktime,application/pdf" };
