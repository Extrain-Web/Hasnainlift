import { useState } from "react";
import { useContent } from "../../../../content/ContentProvider";
import ClassicHeading from "../../../Shared/ClassicHeading";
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
    "w-full rounded-sm border border-slate-400 bg-white px-4 py-3 text-base text-ink placeholder:text-slate-500 outline-none transition-colors focus:border-ink focus:ring-1 focus:ring-ink";
const labelClass = "mb-1.5 block text-sm font-medium text-ink";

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
    const assistantClass = "inline-flex items-center gap-2 rounded-sm border border-ink px-7 py-3.5 text-base font-medium text-ink transition-colors hover:bg-ink hover:text-white";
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
        <section className="border-t border-line bg-paper py-20 lg:py-24">
            <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <ClassicHeading eyebrow={c("home.plan.eyebrow")} title={c("home.plan.title")} subtitle={c("home.plan.subtitle")} />

                <div className="mt-12 grid border border-line bg-white lg:grid-cols-[5fr_7fr]">
                    {/* Left: picture + contact details */}
                    <div className="flex flex-col border-b border-line lg:border-r lg:border-b-0">
                        <img src={c("home.plan.featuredImage")} alt={c("home.plan.featuredTitle")} loading="lazy" className="h-64 w-full object-cover lg:h-auto lg:min-h-64 lg:flex-1 lg:basis-0" />
                        <div className="p-6 sm:p-8">
                            <h3 className="font-classic text-xl font-semibold text-ink">{c("home.plan.featuredTitle")}</h3>
                            <p className="mt-1 text-sm leading-relaxed text-slate-600">{c("home.plan.featuredText")}</p>
                            <ul className="mt-5 divide-y divide-line border-t border-line">
                                {contactInfo.map((item) => {
                                    const Wrapper = item.href ? "a" : "div";
                                    return (
                                        <li key={item.label}>
                                            <Wrapper href={item.href} className={`flex items-start gap-3 py-3 text-ink ${item.href ? "hover:text-gold" : ""}`}>
                                                <Icon name={item.icon} className="mt-1 h-4 w-4 shrink-0 text-gold" />
                                                <span className="min-w-0">
                                                    <span className="block text-sm text-slate-500">{item.label}</span>
                                                    <span className="block text-base break-words">{item.value}</span>
                                                </span>
                                            </Wrapper>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>

                    {/* Right: form */}
                    <form onSubmit={handleSubmit} className="p-6 sm:p-10">
                        <h3 className="font-classic text-2xl font-semibold text-ink">{c("home.plan.formTitle")}</h3>
                        <p className="mt-2 text-base text-slate-600">{c("home.plan.formSubtitle")}</p>

                        <div className="mt-7 grid gap-5 sm:grid-cols-2">
                            {choices.map((field) => (
                                <label key={field.name} className="block">
                                    <span className={labelClass}>{field.label}</span>
                                    <select name={field.name} defaultValue="" className={inputClass}>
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
                                <span className={labelClass}>{c("home.plan.floorsLabel")}</span>
                                <input name="floors" type="number" min="1" max="500" inputMode="numeric" className={inputClass} />
                            </label>
                            {fields.map((field) => (
                                <label key={field.name} className="block">
                                    <span className={labelClass}>
                                        {field.label} <span className="text-red-700">*</span>
                                    </span>
                                    <input required name={field.name} type={field.type} placeholder={field.placeholder} className={inputClass} />
                                </label>
                            ))}
                            <label className="block sm:col-span-2">
                                <span className={labelClass}>{c("home.plan.messageLabel")}</span>
                                <textarea name="message" rows="3" placeholder={c("home.plan.messagePlaceholder")} className={`${inputClass} resize-y`} />
                            </label>
                        </div>

                        <button type="submit" className="mt-7 inline-flex w-full items-center justify-center rounded-sm bg-ink px-8 py-3.5 text-base font-medium text-white transition-colors hover:bg-slate-700 sm:w-auto">
                            {c("home.plan.submitLabel")}
                        </button>

                        {error && (
                            <p role="alert" className="mt-4 text-sm font-medium text-red-700">
                                {error}
                            </p>
                        )}
                        {submitted && (
                            <p role="status" className="mt-4 flex items-center gap-2 text-sm font-medium text-green-800">
                                <Icon name="check" /> {c("home.plan.thanks")}
                            </p>
                        )}
                    </form>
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
