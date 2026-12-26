import { useState } from "react";
import { Navigate } from "react-router";
import api from "../../../lib/api";
import { useAuth } from "../context";
import Ico from "../icons";
import { Button, Spinner, inputClass, Label } from "../ui";

const Login = () => {
    const { user, setUser } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [show, setShow] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    if (user) return <Navigate to="/admin" replace />;

    const submit = async (e) => {
        e.preventDefault();
        setError("");
        setBusy(true);
        try {
            const u = await api("/api/admin/login", { method: "POST", body: { email: email.trim(), password } });
            setUser(u);
        } catch (err) {
            if (err.status === 429) setError("Too many login attempts. Please wait a minute and try again.");
            else if (err.status === 422) setError(Object.values(err.errors)[0]?.[0] || "The email or password is incorrect.");
            else setError(err.message || "Could not sign in. Please try again.");
            setBusy(false);
        }
    };

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#070b11] px-4 font-sans text-slate-200">
            <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-40 -bottom-40 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />
            <div className="relative w-full max-w-md">
                <div className="mb-8 flex flex-col items-center gap-3 text-center">
                    <img src="/images/brand/logo-mark.svg" alt="" className="h-16 w-auto object-contain" />
                    <div>
                        <p className="font-heading text-xl font-semibold text-white">Hasnain Lift</p>
                        <p className="text-sm text-amber-400">Admin Login</p>
                    </div>
                </div>

                <form onSubmit={submit} noValidate className="space-y-5 rounded-2xl border border-white/10 bg-slate-900/70 p-7 shadow-2xl backdrop-blur">
                    {error && (
                        <div role="alert" className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-3 text-sm text-red-200">
                            <Ico name="alert" className="mt-0.5 h-4 w-4 shrink-0" />
                            {error}
                        </div>
                    )}
                    <div>
                        <Label htmlFor="login-email">Email</Label>
                        <input
                            id="login-email"
                            type="email"
                            autoComplete="username"
                            autoFocus
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={inputClass}
                            placeholder="you@example.com"
                        />
                    </div>
                    <div>
                        <Label htmlFor="login-password">Password</Label>
                        <div className="relative">
                            <input
                                id="login-password"
                                type={show ? "text" : "password"}
                                autoComplete="current-password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className={`${inputClass} pr-11`}
                                placeholder="Your password"
                            />
                            <button
                                type="button"
                                onClick={() => setShow((s) => !s)}
                                aria-label={show ? "Hide password" : "Show password"}
                                className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-slate-400 hover:text-white focus:outline-none focus-visible:text-amber-400"
                            >
                                <Ico name={show ? "eyeOff" : "eye"} className="h-4.5 w-4.5" />
                            </button>
                        </div>
                    </div>
                    <Button type="submit" loading={busy} disabled={!email || !password} className="w-full">
                        {busy ? "Signing in..." : "Sign in"}
                    </Button>
                </form>

                {user === undefined && (
                    <p className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
                        <Spinner className="h-3 w-3" /> Checking session...
                    </p>
                )}
                <p className="mt-6 text-center text-xs text-slate-500">
                    <a href="/" className="hover:text-slate-300">
                        Back to website
                    </a>
                </p>
            </div>
        </div>
    );
};

export default Login;
