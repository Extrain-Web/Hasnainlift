import { createContext, useCallback, useContext, useEffect, useState } from "react";
import api from "../../lib/api";

export const AuthContext = createContext(null);
export const ToastContext = createContext(() => {});

export const useAuth = () => useContext(AuthContext);
export const useToast = () => useContext(ToastContext);

// GET helper: { data, error, loading, reload, setData }. A 401 logs the user out.
export function useFetch(path) {
    const auth = useAuth();
    const setUser = auth?.setUser;
    const [tick, setTick] = useState(0);
    const [res, setRes] = useState({ key: null });
    const key = `${path}|${tick}`;

    useEffect(() => {
        let cancelled = false;
        api(path)
            .then((data) => !cancelled && setRes({ key, data }))
            .catch((error) => {
                if (cancelled) return;
                if (error.status === 401) setUser?.(null);
                setRes({ key, error });
            });
        return () => {
            cancelled = true;
        };
    }, [path, key, setUser]);

    const reload = useCallback(() => setTick((t) => t + 1), []);
    const setData = useCallback((updater) => setRes((r) => ({ ...r, data: typeof updater === "function" ? updater(r.data) : updater })), []);
    const loading = res.key !== key;
    return { data: res.data, error: loading ? null : res.error, loading, reload, setData };
}

// Upload a file to the media library with progress (XHR so we get upload events)
export function uploadMedia(file, onProgress) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("POST", "/api/admin/media");
        xhr.setRequestHeader("Accept", "application/json");
        xhr.setRequestHeader("X-Requested-With", "XMLHttpRequest");
        const token = document.querySelector('meta[name="csrf-token"]')?.content;
        if (token) xhr.setRequestHeader("X-CSRF-TOKEN", token);
        xhr.withCredentials = true;
        xhr.upload.onprogress = (e) => e.lengthComputable && onProgress?.(Math.round((e.loaded / e.total) * 100));
        xhr.onerror = () => reject(new Error("Network error while uploading."));
        xhr.onload = () => {
            let body = null;
            try {
                body = JSON.parse(xhr.responseText);
            } catch {
                /* ignore */
            }
            if (xhr.status >= 200 && xhr.status < 300) return resolve(body);
            const first = body?.errors && Object.values(body.errors)[0];
            const msg = xhr.status === 413 ? "File is too large." : (Array.isArray(first) ? first[0] : null) || body?.message || "Upload failed.";
            reject(new Error(msg));
        };
        const fd = new FormData();
        fd.append("file", file);
        xhr.send(fd);
    });
}
