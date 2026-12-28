import { useState } from "react";
import { useContent } from "../../../../content/ContentProvider";
import SmartLink from "../../../Shared/SmartLink";
import { arr, isOn } from "../../../../lib/content";

import submitInquiry from "../../../../lib/submitInquiry";

// Small inline icon set (no extra package needed)
const icons = {
    user: <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" />,
    phone: (
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.1 9.9a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z" />
    ),
    mail: <path d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zM22 6l-10 7L2 6" />,
    pin: <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0zM12 13a3 3 0 100-6 3 3 0 000 6z" />,
    message: <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    check: <path d="M20 6L9 17l-5-5" />,
};

const Icon = ({ name, className = "h-4 w-4" }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {icons[name]}
    </svg>
);

const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.03] py-3 pr-4 pl-11 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-teal-400/60 focus:bg-white/[0.06] focus:ring-4 focus:ring-teal-400/10";

const selectClass =
    "w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 text-sm text-white outline-none transition focus:border-teal-400/60 focus:ring-4 focus:ring-teal-400/10";

const ExperienceElevation = () => {
    const { c } = useContent();
    const contactInfo = [
        { icon: "phone", label: c("home.plan.phoneLabel"), value: c("global.contact.phone"), href: c("global.contact.phoneLink") },
        { icon: "mail", label: c("home.plan.emailLabel"), value: c("global.contact.email"), href: `mailto:${c("global.contact.email")}` },
        { icon: "pin", label: c("home.plan.addressLabel"), value: c("global.contact.address") },
    ].filter((item) => item.value);
    const fields = [
        { name: "name", label: c("home.plan.nameLabel"), type: "text", icon: "user", placeholder: c("home.plan.namePlaceholder") },
        { name: "phone", label: c("home.plan.phoneFieldLabel"), type: "tel", icon: "phone", placeholder: c("home.plan.phonePlaceholder") },
        { name: "email", label: c("home.plan.emailFieldLabel"), type: "email", icon: "mail", placeholder: c("home.plan.emailPlaceholder") },
        { name: "location", label: c("home.plan.locationLabel"), type: "text", icon: "pin", placeholder: c("home.plan.locationPlaceholder") },
    ];
    const choices = [
        { name: "inquiryType", label: c("home.plan.typeLabel"), options: arr(c("home.plan.types")) },
        { name: "finish", label: c("home.plan.finishLabel"), options: arr(c("home.plan.finishes")) },
    ].map((field) => ({ ...field, options: field.options.map((o) => o.name).filter(Boolean) })).filter((field) => field.options.length);
    const assistant = c("home.plan.assistantLabel");
    const assistantLink = String(c("home.plan.assistantLink") ?? "").trim();
    const assistantClass = "inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/20";
    const [submitted, setSubmitted] = useState(false);

    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        setError("");
        setSubmitted(false);
        try {
            await submitInquiry(form);
            setSubmitted(true);
            form.reset();
        } catch (err) {
            setError(err.message);
        }
    };

    if (!isOn(c("home.plan.show"))) return null;
    return (
        <section className="relative overflow-hidden bg-slate-950 py-20 lg:py-24">
            {/* Ambient glows */}
            <div className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-teal-500/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-40 -bottom-40 h-[500px] w-[500px] rounded-full bg-amber-500/10 blur-3xl" />

            <div className="relative mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                {/* Heading */}
                <div className="mx-auto max-w-2xl text-center">
                    <span className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-400">{c("home.plan.eyebrow")}</span>
                    <h2 className="mt-3 bg-gradient-to-r from-teal-300 via-teal-400 to-amber-300 bg-clip-text text-4xl font-semibold tracking-[0.08em] text-transparent uppercase sm:text-5xl lg:text-[2.75rem]">
                        {c("home.plan.title")}
                    </h2>
                    <p className="mt-3 text-base text-slate-400 sm:text-lg">{c("home.plan.subtitle")}</p>
                    <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
                </div>

                <div className="mt-12 grid gap-8 lg:mt-8 lg:grid-cols-2 lg:gap-10">
                    {/* Left: showcase + contact info */}
                    <div className="flex flex-col gap-5 lg:gap-3">
                        <div className="group relative h-72 overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/40 sm:h-80 lg:h-auto lg:min-h-52 lg:flex-1">
                            <img
                                src={c("home.plan.featuredImage")}
                                alt={c("home.plan.featuredTitle")}
                                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                            <span className="absolute top-5 left-5 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-white backdrop-blur-md">
                                {c("home.plan.featuredBadge")}
                            </span>
                            <div className="absolute right-6 bottom-6 left-6">
                                <h3 className="text-2xl font-semibold tracking-[0.1em] text-white uppercase">{c("home.plan.featuredTitle")}</h3>
                                <p className="mt-1 text-sm text-slate-300">{c("home.plan.featuredText")}</p>
                            </div>
                        </div>

                        {contactInfo.map((item) => {
                            const Wrapper = item.href ? "a" : "div";
                            return (
                                <Wrapper
                                    key={item.label}
                                    href={item.href}
                                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:-translate-y-0.5 hover:border-teal-400/40 hover:bg-white/[0.06] lg:p-3"
                                >
                                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-300 ring-1 ring-teal-400/20 transition group-hover:bg-teal-500 group-hover:text-white">
                                        <Icon name={item.icon} className="h-5 w-5" />
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                                            {item.label}
                                        </span>
                                        <span className="mt-0.5 block truncate text-sm font-semibold text-white sm:text-base">
                                            {item.value}
                                        </span>
                                    </span>
                                </Wrapper>
                            );
                        })}
                    </div>

                    {/* Right: form */}
                    <div className="relative rounded-3xl bg-gradient-to-br from-amber-400/40 via-white/10 to-teal-400/30 p-px shadow-2xl shadow-black/40">
                        <form onSubmit={handleSubmit} className="h-full rounded-3xl bg-slate-900/95 p-7 backdrop-blur-xl sm:p-10 lg:p-8">
                            <h3 className="text-2xl font-semibold tracking-[0.08em] text-white uppercase">{c("home.plan.formTitle")}</h3>
                            <p className="mt-2 text-sm text-slate-400">{c("home.plan.formSubtitle")}</p>

                            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-6 lg:gap-4">
                                {choices.map((field) => (
                                    <label key={field.name} className="block">
                                        <span className="mb-2 block text-sm font-semibold text-slate-200">{field.label}</span>
                                        <select name={field.name} defaultValue="" className={selectClass}>
                                            <option value="">{c("home.plan.choosePlaceholder")}</option>
                                            {field.options.map((option) => (
                                                <option key={option} value={option}>
                                                    {option}
                                                </option>
                                            ))}
                                        </select>
                                    </label>
                                ))}
                                <label className="block sm:col-span-2">
                                    <span className="mb-2 block text-sm font-semibold text-slate-200">{c("home.plan.floorsLabel")}</span>
                                    <input name="floors" type="number" min="1" max="500" inputMode="numeric" className={selectClass} />
                                </label>
                                {fields.map((field) => (
                                    <label key={field.name} className="block">
                                        <span className="mb-2 block text-sm font-semibold text-slate-200">
                                            {field.label} <span className="text-amber-400">*</span>
                                        </span>
                                        <span className="relative block">
                                            <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-slate-500">
                                                <Icon name={field.icon} />
                                            </span>
                                            <input
                                                required
                                                name={field.name}
                                                type={field.type}
                                                placeholder={field.placeholder}
                                                className={inputClass}
                                            />
                                        </span>
                                    </label>
                                ))}

                                <label className="block sm:col-span-2">
                                    <span className="mb-2 block text-sm font-semibold text-slate-200">{c("home.plan.messageLabel")}</span>
                                    <span className="relative block">
                                        <span className="pointer-events-none absolute top-4 left-4 text-slate-500">
                                            <Icon name="message" />
                                        </span>
                                        <textarea
                                            name="message"
                                            rows="3"
                                            placeholder={c("home.plan.messagePlaceholder")}
                                            className={`${inputClass} resize-none`}
                                        />
                                    </span>
                                </label>
                            </div>

                            <button
                                type="submit"
                                className="group mt-8 flex w-full lg:mt-6 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-4 text-sm font-bold tracking-[0.2em] text-slate-950 uppercase shadow-lg shadow-amber-500/25 transition hover:-translate-y-0.5 hover:shadow-amber-500/40"
                            >
                                {c("home.plan.submitLabel")}
                                <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                            </button>

                            {error && (
                                <p role="alert" className="mt-4 text-center text-sm font-medium text-red-400">
                                    {error}
                                </p>
                            )}
                            {submitted && (
                                <p className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-teal-300">
                                    <Icon name="check" /> {c("home.plan.thanks")}
                                </p>
                            )}
                        </form>
                    </div>
                </div>

                {assistant && (
                    <div className="mt-10 text-center">
                        {assistantLink ? (
                            <SmartLink to={assistantLink} className={assistantClass}>
                                <Icon name="message" /> {assistant}
                            </SmartLink>
                        ) : (
                            <button type="button" className={assistantClass}>
                                <Icon name="message" /> {assistant}
                            </button>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
};

export default ExperienceElevation;
