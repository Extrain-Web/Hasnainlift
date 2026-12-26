// Small helpers for reading admin-edited content safely.

// Always returns an array (a list that was saved empty or broken becomes [])
export const arr = (value) => (Array.isArray(value) ? value.filter((item) => item && typeof item === "object") : []);

// One item per line -> ["a", "b"]
export const lines = (value) =>
    String(value ?? "")
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);

// "yes"/"no" style switch. Anything except an explicit "no"/"false"/"0"/"hidden" counts as yes.
export const isVisible = (value) => !["no", "false", "0", "hidden", "hide"].includes(String(value ?? "yes").trim().toLowerCase());
// Toggle value ("yes"/"no"/true/false) -> boolean. Missing or empty = on.
export const isOn = (value) => (typeof value === "boolean" ? value : isVisible(value));
export const isYes =(value) => ["yes", "true", "1"].includes(String(value ?? "").trim().toLowerCase());

// "24" / 24 / "24+" -> number (0 when it is not a number)
export const num = (value) => {
    const n = parseFloat(String(value ?? "").replace(/[^0-9.-]/g, ""));
    return Number.isFinite(n) ? n : 0;
};

// "2026-12-18" -> "18 Dec 2026"; anything else is shown as written
export const formatDate = (value) => {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};
