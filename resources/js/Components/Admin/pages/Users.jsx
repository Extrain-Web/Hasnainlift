import { useState } from "react";
import api from "../../../lib/api";
import { useAuth, useFetch, useToast } from "../context";
import Ico from "../icons";
import { Badge, Button, ConfirmDialog, EmptyState, ErrorBanner, Label, PageHeader, Panel, Skeleton, inputClass } from "../ui";
import { errorMessage, fmtDate } from "../utils";

const blank = { name: "", email: "", password: "", password_confirmation: "" };

const Users = () => {
    const { user } = useAuth();
    const toast = useToast();
    const { data, error, loading, reload } = useFetch("/api/admin/users");
    const [form, setForm] = useState(blank);
    const [errors, setErrors] = useState({});
    const [show, setShow] = useState(false);
    const [busy, setBusy] = useState(false);
    const [target, setTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const users = Array.isArray(data) ? data : [];
    const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

    const submit = async (e) => {
        e.preventDefault();
        const local = {};
        if (!form.name.trim()) local.name = ["Enter a name."];
        if (!/^\S+@\S+\.\S+$/.test(form.email)) local.email = ["Enter a valid email address."];
        if (form.password.length < 8) local.password = ["Password must be at least 8 characters."];
        if (form.password !== form.password_confirmation) local.password_confirmation = ["The passwords do not match."];
        setErrors(local);
        if (Object.keys(local).length) return;
        setBusy(true);
        try {
            await api("/api/admin/users", { method: "POST", body: form });
            setForm(blank);
            setShow(false);
            toast("Admin added");
            reload();
        } catch (err) {
            if (err.status === 422 && Object.keys(err.errors).length) setErrors(err.errors);
            else toast(errorMessage(err), "error");
        }
        setBusy(false);
    };

    const remove = async () => {
        setDeleting(true);
        try {
            await api(`/api/admin/users/${target.id}`, { method: "DELETE" });
            toast("Admin removed");
            setTarget(null);
            reload();
        } catch (err) {
            toast(errorMessage(err), "error");
            setTarget(null);
        }
        setDeleting(false);
    };

    const field = (k, label, props = {}) => (
        <div>
            <Label htmlFor={`u-${k}`}>{label}</Label>
            <input
                id={`u-${k}`}
                value={form[k]}
                onChange={set(k)}
                aria-invalid={!!errors[k]}
                aria-describedby={errors[k] ? `u-${k}-err` : undefined}
                className={`${inputClass} ${errors[k] ? "border-red-500/60" : ""}`}
                {...props}
            />
            {errors[k] && (
                <p id={`u-${k}-err`} role="alert" className="mt-1.5 text-xs text-red-300">
                    {errors[k][0]}
                </p>
            )}
        </div>
    );

    return (
        <>
            <PageHeader title="Admins" subtitle="People who can sign in to this admin panel." />
            <div className="grid gap-6 lg:grid-cols-5">
                <Panel title="Admin accounts" className="lg:col-span-3" bodyClassName="">
                    {error ? (
                        <div className="p-5">
                            <ErrorBanner error={error} onRetry={reload} />
                        </div>
                    ) : loading && !data ? (
                        <div className="space-y-3 p-5">
                            <Skeleton className="h-12" />
                            <Skeleton className="h-12" />
                        </div>
                    ) : !users.length ? (
                        <EmptyState icon="user" title="No admins yet" text="Add the first admin using the form." />
                    ) : (
                        <ul className="divide-y divide-white/5">
                            {users.map((u) => {
                                const me = u.id === user?.id || u.email === user?.email;
                                return (
                                    <li key={u.id} className="flex items-center gap-3 px-5 py-3.5">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-sm font-semibold text-amber-300 uppercase">
                                            {(u.name || u.email || "A")[0]}
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-white">
                                                <span className="truncate">{u.name}</span>
                                                {me && <Badge tone="teal">You</Badge>}
                                            </p>
                                            <p className="truncate text-xs text-slate-400">{u.email}</p>
                                            {u.created_at && <p className="text-xs text-slate-500">Added {fmtDate(u.created_at)}</p>}
                                        </div>
                                        <Button variant="danger" size="sm" icon="trash" onClick={() => setTarget(u)} disabled={me} title={me ? "You cannot delete yourself" : undefined}>
                                            Delete
                                        </Button>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </Panel>

                <Panel title="Add admin" className="h-fit lg:col-span-2">
                    <form onSubmit={submit} noValidate className="space-y-4">
                        {field("name", "Name", { type: "text", autoComplete: "off" })}
                        {field("email", "Email", { type: "email", autoComplete: "off" })}
                        {field("password", "Password", { type: show ? "text" : "password", autoComplete: "new-password" })}
                        {field("password_confirmation", "Confirm password", { type: show ? "text" : "password", autoComplete: "new-password" })}
                        <button
                            type="button"
                            onClick={() => setShow((s) => !s)}
                            className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                        >
                            <Ico name={show ? "eyeOff" : "eye"} /> {show ? "Hide" : "Show"} passwords
                        </button>
                        <div>
                            <Button type="submit" loading={busy} icon="plus">
                                Add admin
                            </Button>
                        </div>
                    </form>
                </Panel>
            </div>

            <ConfirmDialog
                open={!!target}
                title="Delete this admin?"
                message={`${target?.name || target?.email} will no longer be able to sign in. This cannot be undone.`}
                loading={deleting}
                onConfirm={remove}
                onCancel={() => setTarget(null)}
            />
        </>
    );
};

export default Users;
