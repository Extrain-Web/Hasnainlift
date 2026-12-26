import { useState } from "react";
import api from "../../../lib/api";
import { useAuth, useToast } from "../context";
import { Button, Label, PageHeader, Panel, inputClass } from "../ui";

const Account = () => {
    const { user } = useAuth();
    const toast = useToast();
    const [form, setForm] = useState({ current_password: "", password: "", password_confirmation: "" });
    const [errors, setErrors] = useState({});
    const [busy, setBusy] = useState(false);

    const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

    const submit = async (e) => {
        e.preventDefault();
        const local = {};
        if (!form.current_password) local.current_password = ["Enter your current password."];
        if (form.password.length < 8) local.password = ["New password must be at least 8 characters."];
        if (form.password !== form.password_confirmation) local.password_confirmation = ["The passwords do not match."];
        setErrors(local);
        if (Object.keys(local).length) return;
        setBusy(true);
        try {
            await api("/api/admin/password", { method: "POST", body: form });
            setForm({ current_password: "", password: "", password_confirmation: "" });
            toast("Password changed");
        } catch (err) {
            if (err.status === 422 && Object.keys(err.errors).length) setErrors(err.errors);
            else toast(err.message, "error");
        }
        setBusy(false);
    };

    const field = (k, label, autoComplete) => (
        <div>
            <Label htmlFor={`pw-${k}`}>{label}</Label>
            <input
                id={`pw-${k}`}
                type="password"
                autoComplete={autoComplete}
                value={form[k]}
                onChange={set(k)}
                aria-invalid={!!errors[k]}
                aria-describedby={errors[k] ? `pw-${k}-err` : undefined}
                className={`${inputClass} ${errors[k] ? "border-red-500/60" : ""}`}
            />
            {errors[k] && (
                <p id={`pw-${k}-err`} role="alert" className="mt-1.5 text-xs text-red-300">
                    {errors[k][0]}
                </p>
            )}
        </div>
    );

    return (
        <>
            <PageHeader title="Account" subtitle="Your admin login details." />
            <div className="grid gap-6 lg:grid-cols-2">
                <Panel title="Profile">
                    <dl className="space-y-4 text-sm">
                        <div>
                            <dt className="text-xs tracking-wide text-slate-500 uppercase">Name</dt>
                            <dd className="mt-0.5 text-slate-200">{user?.name}</dd>
                        </div>
                        <div>
                            <dt className="text-xs tracking-wide text-slate-500 uppercase">Email</dt>
                            <dd className="mt-0.5 text-slate-200">{user?.email}</dd>
                        </div>
                    </dl>
                </Panel>
                <Panel title="Change password">
                    <form onSubmit={submit} noValidate className="space-y-4">
                        {field("current_password", "Current password", "current-password")}
                        {field("password", "New password", "new-password")}
                        {field("password_confirmation", "Confirm new password", "new-password")}
                        <Button type="submit" loading={busy} icon="lock">
                            Update password
                        </Button>
                    </form>
                </Panel>
            </div>
        </>
    );
};

export default Account;
