import { Link } from "react-router";
import CompletedProjects from "./CompletedProjects";
import PageHero from "../../Shared/PageHero";
import CTABanner from "../../Shared/CTABanner";
import SectionHeading from "../../Shared/SectionHeading";
import Reveal from "../../Shared/Reveal";
import Icon from "../../Shared/Icon";
import usePageTitle from "../../../hooks/usePageTitle";
import { useContent } from "../../../content/ContentProvider";
import { arr, lines, isOn } from "../../../lib/content";

const Projects = () => {
    const { c } = useContent();
    usePageTitle(c("projects.seo.title"), c("projects.seo.description"));
    const sectors = arr(c("sectors.items"));
    const promises = arr(c("projects.includes.items"));

    return (
        <div className={`bg-slate-950 ${isOn(c("projects.hero.show")) ? "" : "pt-24"}`}>
            {isOn(c("projects.hero.show")) && (
                <PageHero
                    eyebrow={c("projects.hero.eyebrow")}
                    title={c("projects.hero.title")}
                    highlight={c("projects.hero.highlight")}
                    subtitle={c("projects.hero.subtitle")}
                    image={c("projects.hero.image")}
                    crumb={c("projects.hero.crumb")}
                />
            )}

            <CompletedProjects />

            {isOn(c("projects.sectors.show")) && (
            <section className="py-20 lg:py-24">
                <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                    <SectionHeading
                        color="teal"
                        title={c("projects.sectors.title")}
                        subtitle={c("projects.sectors.subtitle")}
                    />
                    <div className="mt-14 grid gap-8 md:grid-cols-2">
                        {sectors.map((sector, index) => (
                            <Reveal key={index} delay={(index % 2) * 120} className="h-full">
                                <article className="group h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-all duration-500 hover:border-teal-400/50 hover:shadow-2xl hover:shadow-teal-500/10">
                                    <div className="relative h-64 overflow-hidden">
                                        <img
                                            src={sector.image}
                                            alt={sector.name ?? ""}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                                        <span className="absolute bottom-4 left-4 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-slate-950">
                                            {sector.tagline ?? ""}
                                        </span>
                                    </div>
                                    <div className="p-8">
                                        <h3 className="text-xl font-semibold text-white uppercase">{sector.name ?? ""}</h3>
                                        <p className="mt-4 leading-relaxed text-slate-300">{sector.text ?? ""}</p>
                                        <ul className="mt-5 space-y-2 text-sm text-slate-300">
                                            {lines(sector.points).map((point, i) => (
                                                <li key={i} className="flex items-center gap-3">
                                                    <Icon name="check" className="h-4 w-4 shrink-0 text-teal-300" />
                                                    {point}
                                                </li>
                                            ))}
                                        </ul>
                                        <Link
                                            to={`/contact?product=${encodeURIComponent(sector.name ?? "")}`}
                                            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-300 transition hover:text-amber-400"
                                        >
                                            {c("projects.sectors.quoteLabel")} <Icon name="arrow" className="h-4 w-4" />
                                        </Link>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
            )}

{isOn(c("projects.includes.show")) && (
            <section className="bg-[#0b0f14] py-20">
                <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                    <SectionHeading title={c("projects.includes.title")} subtitle={c("projects.includes.subtitle")} />
                    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {promises.map((item, index) => (
                            <Reveal key={index} delay={index * 100} className="h-full">
                                <div className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center">
                                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-500/10 text-teal-300 ring-1 ring-teal-400/30">
                                        <Icon name={item.icon} className="h-6 w-6" />
                                    </span>
                                    <h3 className="mt-5 text-lg font-semibold text-white">{item.title ?? ""}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.text ?? ""}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
            )}

            {isOn(c("projects.cta.show")) && <CTABanner title={c("projects.cta.title")} text={c("projects.cta.text")} />}
        </div>
    );
};

export default Projects;
