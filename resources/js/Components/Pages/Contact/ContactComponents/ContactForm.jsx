import { useState } from "react";
import { useSearchParams } from "react-router";
import Reveal from "../../../Shared/Reveal";
import Icon from "../../../Shared/Icon";
import { useContent } from "../../../../content/ContentProvider";
import { arr, isOn } from "../../../../lib/content";
import { socialLinks } from "../../../../lib/pages";
import submitInquiry from "../../../../lib/submitInquiry";

// Option lists are admin-editable lists of { name }
const options = (value) => arr(value).map((item) => String(item.name ?? "").trim()).filter(Boolean);

const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.03] py-3 pr-4 pl-11 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-teal-400/60 focus:bg-white/[0.06] focus:ring-4 focus:ring-teal-400/10";

const Field = ({ label, icon, required, children }) => (
    <label className="block">
        <span className="mb-2 block text-sm font-medium text-slate-200">
            {label} {required && <span className="text-amber-400">*</span>}
        </span>
        <span className="relative block">
            <span className="pointer-events-none absolute top-3.5 left-4 text-slate-500">
                <Icon name={icon} />
            </span>
            {children}
        </span>
    </label>
);

const ContactForm = () => {
    const { c } = useContent();
    const inquiryTypes = options(c("contact.form.inquiryTypes"));
    const buildingTypes = options(c("contact.form.buildingTypes"));
    const hours = arr(c("contact.map.hours"));
    const socials = socialLinks(c).map((item) => ({ label: item.name, icon: item.icon, href: item.url }));
    const showForm = isOn(c("contact.form.show"));
    const showSide = isOn(c("contact.map.show"));
    const showMap = showSide && isOn(c("contact.map.showMap"));
    const showHours = showSide && isOn(c("contact.map.showHours"));
    const showFollow = showSide && isOn(c("contact.map.showFollow"));
    const hasSide = showMap || showHours || showFollow;
    const mapQuery = c("global.contact.mapQuery");
    const [chosen, setType] = useState("");
    const type = chosen || inquiryTypes[0] || "";
    const [status, setStatus] = useState("idle"); // idle | sending | sent
    const [params] = useSearchParams();
    const product = params.get("product");
    const [message, setMessage] = useState(product ? `${c("contact.form.productPrefix")} ${product.slice(0, 80)}` : "");
    const [reference, setReference] = useState("");

    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        setStatus("sending");
        setError("");
        try {
            const result = await submitInquiry(form);
            setReference(result.reference);
            setStatus("sent");
            setMessage("");
            form.reset();
        } catch (err) {
            setError(err.message);
            setStatus("idle");
        }
    };

    if (!showForm && !hasSide) return null;

    return (
        <section className="relative overflow-hidden bg-slate-950 py-20 lg:py-24">
            <div className="pointer-events-none absolute top-40 -right-40 h-[500px] w-[500px] rounded-full bg-amber-500/10 blur-3xl" />

            <div
                className={`relative mx-auto grid w-full max-w-site gap-8 px-5 sm:px-10 lg:px-16 xl:px-24 ${
                    showForm && hasSide ? "lg:grid-cols-[1.5fr_1fr]" : "lg:mx-auto lg:max-w-4xl"
                }`}
            >
                {/* Form */}
                {showForm && (
                <Reveal from="left">
                    <div className="rounded-3xl bg-gradient-to-br from-amber-400/40 via-white/10 to-teal-400/30 p-px shadow-2xl shadow-black/40">
                        <div className="rounded-3xl bg-slate-900/95 p-7 sm:p-10">
                            {status === "sent" ? (
                                <div className="animate-fade-in flex min-h-[520px] flex-col items-center justify-center text-center">
                                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-teal-500/15 text-teal-300 ring-1 ring-teal-400/40">
                                        <Icon name="check" className="h-10 w-10" />
                                    </span>
                                    <h3 className="mt-6 text-2xl font-semibold text-white">{c("contact.form.successTitle")}</h3>
                                    <p className="mt-3 max-w-md text-slate-400">
                                        {c("contact.form.successText")}
                                    </p>
                                    <p className="mt-5 rounded-xl border border-white/10 bg-white/5 px-5 py-2 font-mono text-sm text-amber-400">
                                        {c("contact.form.referenceLabel")} {reference}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setStatus("idle")}
                                        className="mt-8 rounded-xl border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-teal-400 hover:text-teal-300"
                                    >
                                        {c("contact.form.againLabel")}
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit}>
                                    <span className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-400">{c("contact.form.eyebrow")}</span>
                                    <h2 className="mt-3 text-3xl font-semibold text-white">{c("contact.form.title")}</h2>
                                    <p className="mt-2 text-sm text-slate-400">
                                        {c("contact.form.subtitle")}
                                    </p>

                                    {/* Inquiry type chips */}
                                    <p className="mt-8 mb-3 text-sm font-medium text-slate-200">{c("contact.form.interestLabel")}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {inquiryTypes.map((item) => (
                                            <button
                                                key={item}
                                                type="button"
                                                onClick={() => setType(item)}
                                                className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 ${
                                                    type === item
                                                        ? "border-amber-400 bg-amber-500 font-medium text-slate-950 shadow-lg shadow-amber-500/25"
                                                        : "border-white/15 text-slate-300 hover:border-white/40 hover:text-white"
                                                }`}
                                            >
                                                {item}
                                            </button>
                                        ))}
                                    </div>
                                    <input type="hidden" name="inquiryType" value={type} />

                                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                                        <Field label={c("contact.form.nameLabel")} icon="users" required>
                                            <input required name="name" placeholder={c("contact.form.namePlaceholder")} className={inputClass} />
                                        </Field>
                                        <Field label={c("contact.form.phoneLabel")} icon="phone" required>
                                            <input required name="phone" type="tel" placeholder={c("contact.form.phonePlaceholder")} className={inputClass} />
                                        </Field>
                                        <Field label={c("contact.form.emailLabel")} icon="mail" required>
                                            <input required name="email" type="email" placeholder={c("contact.form.emailPlaceholder")} className={inputClass} />
                                        </Field>
                                        <Field label={c("contact.form.companyLabel")} icon="building">
                                            <input name="company" placeholder={c("contact.form.companyPlaceholder")} className={inputClass} />
                                        </Field>
                                        <Field label={c("contact.form.buildingLabel")} icon="building" required>
                                            <select required name="buildingType" defaultValue="" className={`${inputClass} appearance-none`}>
                                                <option value="" disabled className="bg-slate-900">
                                                    {c("contact.form.buildingPlaceholder")}
                                                </option>
                                                {buildingTypes.map((item) => (
                                                    <option key={item} className="bg-slate-900">
                                                        {item}
                                                    </option>
                                                ))}
                                            </select>
                                        </Field>
                                        <Field label={c("contact.form.locationLabel")} icon="pin" required>
                                            <input required name="location" placeholder={c("contact.form.locationPlaceholder")} className={inputClass} />
                                        </Field>
                                        <Field label={c("contact.form.floorsLabel")} icon="up">
                                            <input name="floors" type="number" min="1" placeholder={c("contact.form.floorsPlaceholder")} className={inputClass} />
                                        </Field>
                                        <Field label={c("contact.form.liftsLabel")} icon="target">
                                            <input name="lifts" type="number" min="1" placeholder={c("contact.form.liftsPlaceholder")} className={inputClass} />
                                        </Field>
                                        <div className="sm:col-span-2">
                                            <Field label={c("contact.form.messageLabel")} icon="mail">
                                                <textarea
                                                    name="message"
                                                    rows="4"
                                                    maxLength={500}
                                                    value={message}
                                                    onChange={(e) => setMessage(e.target.value)}
                                                    placeholder={c("contact.form.messagePlaceholder")}
                                                    className={`${inputClass} resize-none`}
                                                />
                                            </Field>
                                            <p className="mt-1 text-right text-xs text-slate-500">{message.length}/500</p>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={status === "sending"}
                                        className="group mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-4 text-sm font-semibold tracking-[0.15em] text-slate-950 uppercase shadow-lg shadow-amber-500/25 transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
                                    >
                                        {status === "sending" ? (
                                            <>
                                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
                                                {c("contact.form.sendingLabel")}
                                            </>
                                        ) : (
                                            <>
                                                {c("contact.form.submitLabel")}
                                                <Icon name="send" className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                                            </>
                                        )}
                                    </button>
                                    {error && (
                                        <p role="alert" className="mt-4 text-center text-sm font-medium text-red-400">
                                            {error}
                                        </p>
                                    )}
                                    <p className="mt-3 flex items-center justify-center gap-2 text-xs text-slate-500">
                                        <Icon name="shield" className="h-3.5 w-3.5" /> {c("contact.form.privacy")}
                                    </p>
                                </form>
                            )}
                        </div>
                    </div>
                </Reveal>
                )}

                {/* Side info */}
                {hasSide && (
                <div className="flex flex-col gap-6">
                    {showMap && (
                    <Reveal from="right">
                        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] shadow-2xl shadow-black/40">
                            <div className="relative h-64">
                                <iframe
                                    title={`${c("global.company.name")} head office map`}
                                    src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=15&output=embed`}
                                    loading="lazy"
                                    className="h-full w-full border-0 [filter:invert(0.9)_hue-rotate(180deg)_saturate(0.6)]"
                                />
                                <span className="absolute top-4 left-4 rounded-lg border border-amber-500/50 bg-slate-950/85 px-3 py-1 text-xs font-semibold text-amber-400 backdrop-blur">
                                    {c("contact.map.badge")}
                                </span>
                            </div>
                            <div className="p-6">
                                <h3 className="text-lg font-semibold text-white">{c("contact.map.title")}</h3>
                                <p className="mt-1 text-sm text-slate-400">{c("contact.map.address")}</p>
                            </div>
                        </div>
                    </Reveal>
                    )}

                    {showHours && (
                    <Reveal from="right" delay={100}>
                        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                            <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                                <Icon name="clock" className="h-5 w-5 text-teal-300" /> {c("contact.map.hoursTitle")}
                            </h3>
                            <ul className="mt-4 divide-y divide-white/5">
                                {hours.map((item, i) => (
                                    <li key={i} className="flex justify-between py-3 text-sm">
                                        <span className="text-slate-400">{item.day ?? ""}</span>
                                        <span className={String(item.time).toLowerCase() === "closed" ? "text-red-400" : "font-medium text-white"}>{item.time ?? ""}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                    )}

                    {showFollow && (
                    <Reveal from="right" delay={200}>
                        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-teal-600/20 to-slate-900 p-6">
                            <h3 className="text-lg font-semibold text-white">{c("contact.map.followTitle")}</h3>
                            <p className="mt-1 text-sm text-slate-400">{c("contact.map.followText")}</p>
                            <div className="mt-4 flex gap-3">
                                {socials.map((item) => (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        aria-label={item.label}
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-amber-400 hover:bg-amber-500 hover:text-slate-950"
                                    >
                                        <Icon name={item.icon} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </Reveal>
                    )}
                </div>
                )}
            </div>
        </section>
    );
};

export default ContactForm;
