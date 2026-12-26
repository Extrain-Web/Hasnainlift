import { Link } from "react-router";
import PageHero from "../../Shared/PageHero";
import CTABanner from "../../Shared/CTABanner";
import SectionHeading from "../../Shared/SectionHeading";
import Reveal from "../../Shared/Reveal";
import Icon from "../../Shared/Icon";
import { useContent } from "../../../content/ContentProvider";
import { arr, isOn } from "../../../lib/content";
import { serviceList } from "../../../lib/details";
import HowItWorks from "./HowItWorks";
import usePageTitle from "../../../hooks/usePageTitle";

const Services = () => {
    const { c } = useContent();
    usePageTitle(c("services.seo.title"), c("services.seo.description"));
    const services = serviceList(c);
    const zones = arr(c("services.areas.items"));
    const hasDetails = isOn(c("services.detail.show"));

    return (
        <div className={`bg-slate-950 ${isOn(c("services.hero.show")) ? "" : "pt-24"}`}>
            {isOn(c("services.hero.show")) && (
                <PageHero
                    eyebrow={c("services.hero.eyebrow")}
                    title={c("services.hero.title")}
                    highlight={c("services.hero.highlight")}
                    subtitle={c("services.hero.subtitle")}
                    image={c("services.hero.image")}
                    crumb={c("services.hero.crumb")}
                />
            )}

{isOn(c("services.offer.show")) && (
            <section className="py-20 lg:py-24">
                <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                    <SectionHeading title={c("services.offer.title")} subtitle={c("services.offer.subtitle")} />
                    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {services.map((service, index) => (
                            <Reveal key={index} delay={(index % 3) * 100} className="h-full">
                                <article className="group relative flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] transition-all duration-500 hover:-translate-y-2 hover:border-teal-400/50 hover:shadow-2xl hover:shadow-teal-500/10">
                                    <div className="relative aspect-[16/10] overflow-hidden rounded-t-3xl bg-slate-900">
                                        {service.image && (
                                            <img src={service.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                                        )}
                                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-950/80 to-transparent" />
                                    </div>
                                    <div className="flex flex-1 flex-col p-7 pt-0">
                                        <span className="z-[1] -mt-7 flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-slate-950 bg-gradient-to-br from-teal-400 to-teal-600 text-white">
                                            <Icon name={service.icon} className="h-5 w-5" />
                                        </span>
                                        <h3 className="mt-4 text-xl font-semibold text-white">
                                            {hasDetails ? (
                                                // The invisible layer makes the whole card clickable
                                                <Link to={service.path} className="transition group-hover:text-teal-300 after:absolute after:inset-0 after:content-['']">
                                                    {service.title ?? ""}
                                                </Link>
                                            ) : (
                                                service.title ?? ""
                                            )}
                                        </h3>
                                        <p className="mt-3 text-sm leading-relaxed text-slate-400">{service.text ?? ""}</p>
                                        {hasDetails && (
                                            <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-amber-400">
                                                {c("services.offer.detailsLabel")}
                                                <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                                            </span>
                                        )}
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
            )}

            <HowItWorks className="bg-[#0b0f14]" />

            {isOn(c("services.areas.show")) && zones.length > 0 && (
                <section className="py-20 lg:py-24">
                    <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                        <SectionHeading title={c("services.areas.title")} subtitle={c("services.areas.subtitle")} />
                        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {zones.map((zone, i) => (
                                <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                                    <h3 className="flex items-center gap-3 text-lg font-semibold text-white">
                                        <Icon name="pin" className="h-5 w-5 shrink-0 text-amber-400" />
                                        {zone.title ?? ""}
                                    </h3>
                                    <p className="mt-3 text-sm leading-relaxed text-slate-400">{zone.text ?? ""}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {isOn(c("services.cta.show")) && <CTABanner title={c("services.cta.title")} text={c("services.cta.text")} />}
        </div>
    );
};

export default Services;
