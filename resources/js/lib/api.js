// Small fetch helper for the Laravel JSON API (session cookie + CSRF token).
const csrf = () => document.querySelector('meta[name="csrf-token"]')?.content;

export class ApiError extends Error {
    constructor(message, status, errors) {
        super(message);
        this.status = status;
        this.errors = errors || {};
    }
}

export default async function api(path, { method = "GET", body, formData } = {}) {
    const headers = { Accept: "application/json", "X-Requested-With": "XMLHttpRequest" };
    const token = csrf();
    if (token) headers["X-CSRF-TOKEN"] = token;
    if (body !== undefined) headers["Content-Type"] = "application/json";

    const response = await fetch(path, {
        method,
        headers,
        credentials: "same-origin",
        body: formData ?? (body !== undefined ? JSON.stringify(body) : undefined),
    });

    let data = null;
    try {
        data = await response.json();
    } catch {
        /* empty body */
    }
    // Login/logout give the page a fresh CSRF token — keep using the newest one
    if (data?.csrf) document.querySelector('meta[name="csrf-token"]')?.setAttribute("content", data.csrf);

    if (!response.ok) {
        // 419 = the page's CSRF token expired
        const message = response.status === 419 ? "Your session expired — please refresh the page." : data?.message || "Something went wrong.";
        throw new ApiError(message, response.status, data?.errors);
    }
    return data;
}
