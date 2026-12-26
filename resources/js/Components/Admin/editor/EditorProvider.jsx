import { useCallback, useEffect, useMemo, useState } from "react";
import { Outlet, useBlocker } from "react-router";
import api from "../../../lib/api";
import { defaults } from "../../../content/schema";
import { useFetch, useToast } from "../context";
import { Button, ConfirmDialog, ErrorBanner, Skeleton } from "../ui";
import { clone, deepEqual, errorMessage } from "../utils";
import { EditorContext } from "./editorContext";

// Holds the saved overrides + the unsaved draft for every page of the editor
const EditorProvider = () => {
    const { data, error, loading, reload, setData } = useFetch("/api/admin/content");
    const toast = useToast();
    const [draft, setDraft] = useState({});
    const [saving, setSaving] = useState(false);
    const saved = useMemo(() => (data && !Array.isArray(data) ? data : {}), [data]);

    const savedValue = useCallback((key) => (saved[key] !== undefined && saved[key] !== null ? saved[key] : defaults[key]), [saved]);
    const getValue = useCallback((key) => (key in draft ? draft[key] : savedValue(key)), [draft, savedValue]);

    const setValue = useCallback(
        (key, value) =>
            setDraft((d) => {
                const next = { ...d };
                if (deepEqual(value, savedValue(key))) delete next[key];
                else next[key] = value;
                return next;
            }),
        [savedValue],
    );

    const resetField = useCallback((key) => setValue(key, clone(defaults[key])), [setValue]);
    const isModified = useCallback((key) => !deepEqual(getValue(key), defaults[key]), [getValue]);
    const isDirty = useCallback((key) => key in draft, [draft]);

    const dirtyCount = Object.keys(draft).length;
    const dirty = dirtyCount > 0;

    const save = async () => {
        const values = {};
        for (const [key, value] of Object.entries(draft)) values[key] = deepEqual(value, defaults[key]) ? null : value;
        setSaving(true);
        try {
            await api("/api/admin/content", { method: "PUT", body: { values } });
            setData((d) => {
                const next = { ...(d && !Array.isArray(d) ? d : {}) };
                for (const [key, value] of Object.entries(values)) {
                    if (value === null) delete next[key];
                    else next[key] = value;
                }
                return next;
            });
            setDraft({});
            toast("Changes saved - they are live on the website.");
        } catch (e) {
            toast(errorMessage(e), "error");
        }
        setSaving(false);
    };

    // warn on tab close / refresh, and block in-app navigation out of the editor
    useEffect(() => {
        if (!dirty) return;
        const handler = (e) => {
            e.preventDefault();
            e.returnValue = "";
        };
        window.addEventListener("beforeunload", handler);
        return () => window.removeEventListener("beforeunload", handler);
    }, [dirty]);

    const blocker = useBlocker(({ nextLocation }) => dirty && !nextLocation.pathname.startsWith("/admin/pages"));

    const value = useMemo(
        () => ({ getValue, setValue, resetField, isModified, isDirty, dirtyCount }),
        [getValue, setValue, resetField, isModified, isDirty, dirtyCount],
    );

    if (error) return <ErrorBanner error={error} onRetry={reload} />;
    if (loading && !data) {
        return (
            <div className="space-y-4">
                <Skeleton className="h-10 w-64" />
                <Skeleton className="h-40" />
                <Skeleton className="h-40" />
            </div>
        );
    }

    return (
        <EditorContext.Provider value={value}>
            <div className="space-y-6">
                <Outlet />
                {dirty && (
                    <div className="sticky bottom-4 z-20">
                        <div
                            role="region"
                            aria-label="Unsaved changes"
                            className="flex flex-wrap items-center gap-3 rounded-2xl border border-amber-400/40 bg-slate-900/95 px-5 py-3.5 shadow-2xl shadow-black/50 backdrop-blur"
                        >
                            <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
                            <p className="flex-1 text-sm font-medium text-white">
                                {dirtyCount} unsaved change{dirtyCount > 1 ? "s" : ""}
                            </p>
                            <Button variant="secondary" size="sm" onClick={() => setDraft({})} disabled={saving}>
                                Discard
                            </Button>
                            <Button size="sm" icon="save" loading={saving} onClick={save}>
                                Save changes
                            </Button>
                        </div>
                    </div>
                )}
            </div>
            <ConfirmDialog
                open={blocker.state === "blocked"}
                title="Leave without saving?"
                message={`You have ${dirtyCount} unsaved change${dirtyCount > 1 ? "s" : ""}. If you leave now they will be lost.`}
                confirmLabel="Leave page"
                onConfirm={() => blocker.proceed?.()}
                onCancel={() => blocker.reset?.()}
            />
        </EditorContext.Provider>
    );
};

export default EditorProvider;
