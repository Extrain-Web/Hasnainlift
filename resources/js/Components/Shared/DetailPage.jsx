import { useState } from "react";
import { Link } from "react-router";
import CTABanner from "./CTABanner";
import Icon from "./Icon";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import usePageTitle from "../../hooks/usePageTitle";
import { useContent } from "../../content/ContentProvider";
import { homeLabel } from "../../lib/pages";

const wrap = "mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24";

// Layout shared by the product and the service detail pages.
// labels: { overview, features, specs, note, related, inquire }
const DetailPage = ({ title, badge, icon, summary, images, details, features, specs, parent, labels, children, related }) => {
    const { c } = useContent();
    usePageTitle(title, summary);
    const [shown, setShown] = useState(0);
    const inquireLink = `/contact?product=${encodeURIComponent(title)}`;

    return (
        <div className="bg-slate-950 pt-28 lg:pt-32">
            <section className="relative overflow-hidden pb-16 lg:pb-20">
                <div className="pointer-events-none absolute -top-20 right-0 h-[500px] w-[500px] rounded-full bg-teal-500/10 blur-3xl" />
                <div className="relative mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
                        <Link to="/" className="transition hover:text-white">{homeLabel(c)}</Link>
                        <Icon name="right" className="h-3.5 w-3.5" />
                        <Link to={parent.path} className="transition hover:text-white">{parent.label}</Link>
                        <Icon name="right" className="h-3.5 w-3.5" />
                        <span className="text-amber-400">{title}</span>
                    </nav>

                    <div className="mt-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                        {/* Name, short text, buttons */}
                        <div className="min-w-0">
                            {icon && (
                                <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-teal-600 text-white shadow-lg shadow-teal-500/30">
                                    <Icon name={icon} className="h-6 w-6" />
                                </span>
                            )}
                            {badge && (
                                <span className="inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-amber-400 uppercase">
                                    {badge}
                                </span>
                            )}
                            <h1 className="mt-4 text-4xl leading-tight font-semibold break-words text-white sm:text-5xl">{title}</h1>
                            {summary && <p className="mt-4 text-lg leading-relaxed text-slate-300">{summary}</p>}

                            {features.length > 0 && (
                                <ul className="mt-7 space-y-3">
                                    {features.slice(0, 4).map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-slate-200">
                                            <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-teal-300" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            )}

                            <div className="mt-8 flex flex-wrap gap-4">
                                <Link
                                    to={inquireLink}
                                    className="group inline-flex items-center gap-2 rounded-xl bg-amber-500 px-7 py-4 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/30 transition hover:-translate-y-0.5 hover:bg-amber-400"
                                >
                                    {labels.inquire}
                                    <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                                </Link>
                                <a
                                    href={c("global.contact.phoneLink")}
                                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-teal-400 hover:text-teal-300"
                                >
                                    <Icon name="phone" className="h-4 w-4" />
                                    {c("global.contact.phone")}
                                </a>
                            </div>
                        </div>

                        {/* Pictures */}
                        <div className="order-first min-w-0 lg:order-last">
                            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl shadow-black/50">
                                {images[shown] && <img key={images[shown]} src={images[shown]} alt={title} className="animate-fade-in h-full w-full object-cover" />}
                            </div>
                            {images.length > 1 && (
                                <div className="mt-4 grid grid-cols-4 gap-3">
                                    {images.map((image, i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            aria-label={`Show picture ${i + 1}`}
                                            aria-pressed={i === shown}
                                            onClick={() => setShown(i)}
                                            className={`aspect-[4/3] overflow-hidden rounded-xl border-2 transition ${
                                                i === shown ? "border-amber-400" : "border-transparent opacity-60 hover:opacity-100"
                                            }`}
                                        >
                                            <img src={image} alt="" loading="lazy" className="h-full w-full object-cover" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {specs.length > 0 && (
                <section className="border-y border-white/10 bg-[#0b0f14] py-16 lg:py-20">
                    <div className={wrap}>
                        <SectionHeading title={labels.specs} subtitle={labels.note} />
                        <dl className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
                            {specs.map((row, i) => (
                                <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-center sm:p-7">
                                    <dt className="text-xs font-semibold tracking-[0.15em] text-amber-400 uppercase">{row.label}</dt>
                                    <dd className="mt-2 text-base font-semibold break-words text-white sm:text-xl">{row.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </section>
            )}

            {details.length > 0 && (
                <section className={`py-16 lg:py-20 ${specs.length > 0 ? "" : "border-y border-white/10 bg-[#0b0f14]"}`}>
                    <div className={wrap}>
                        <SectionHeading color="teal" title={labels.overview} />
                        <div className="mx-auto mt-10 max-w-3xl space-y-5 text-center text-lg leading-relaxed text-slate-300">
                            {details.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
                        </div>
                    </div>
                </section>
            )}

            {features.length > 0 && (
                <section className={`py-16 lg:py-20 ${specs.length > 0 ? "border-y border-white/10 bg-[#0b0f14]" : ""}`}>
                    <div className={wrap}>
                        <SectionHeading title={labels.features} />
                        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                            {features.map((feature, i) => (
                                <li key={i} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 font-medium text-slate-100 sm:p-6">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-400/15 text-teal-300">
                                        <Icon name="check" className="h-5 w-5" />
                                    </span>
                                    <span className="min-w-0">{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            {children}

            {related.length > 0 && (
                <section className="py-16 lg:py-20">
                    <div className={wrap}>
                        <SectionHeading title={labels.related} />
                        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
                            {related.map((item, i) => (
                                <Reveal key={item.path} delay={i * 100} className="h-full">
                                    <Link to={item.path} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition duration-500 hover:-translate-y-1 hover:border-amber-400/50 hover:shadow-2xl hover:shadow-amber-500/10">
                                        <div className="aspect-[16/10] overflow-hidden bg-slate-900">
                                            {item.image && <img src={item.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />}
                                        </div>
                                        <div className="flex flex-1 items-center justify-between gap-6 p-6 sm:p-8">
                                            <div className="min-w-0">
                                                <h3 className="text-xl font-semibold text-white sm:text-2xl">{item.title}</h3>
                                                {item.text && <p className="mt-2 leading-relaxed text-slate-400">{item.text}</p>}
                                            </div>
                                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-500 text-slate-950 transition group-hover:translate-x-1">
                                                <Icon name="arrow" className="h-5 w-5" />
                                            </span>
                                        </div>
                                    </Link>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <CTABanner />
        </div>
    );
};

export default DetailPage;
