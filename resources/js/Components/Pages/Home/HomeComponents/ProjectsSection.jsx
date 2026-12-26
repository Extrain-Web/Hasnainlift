import { Link } from "react-router";
import Reveal from "../../../Shared/Reveal";
import SectionHeading from "../../../Shared/SectionHeading";
import Icon from "../../../Shared/Icon";
import { useContent } from "../../../../content/ContentProvider";
import { arr, num, isOn } from "../../../../lib/content";

const ProjectsSection = () => {
    const { c } = useContent();
    const count = num(c("home.sectors.count")) || 4;
    const featured = arr(c("sectors.items")).slice(0, count);
    if (!isOn(c("home.sectors.show"))) return null;
    return (
        <section className="relative overflow-hidden bg-[#0b0f14] py-24 lg:py-28">
            <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-teal-500/10 blur-3xl" />

            <div className="relative mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <SectionHeading
                    color="teal"
                    title={c("home.sectors.title")}
                    subtitle={c("home.sectors.subtitle")}
                />

                <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {featured.map((sector, index) => (
                        <Reveal key={index} delay={index * 120} className="h-full">
                            <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-all duration-500 hover:-translate-y-2 hover:border-teal-400/50 hover:shadow-2xl hover:shadow-teal-500/10">
                                <div className="relative h-52 overflow-hidden">
                                    <img
                                        src={sector.image}
                                        alt={sector.name ?? ""}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
                                </div>
                                <div className="flex flex-1 flex-col p-6">
                                    <h3 className="text-lg leading-snug font-semibold text-white uppercase transition group-hover:text-teal-300">
                                        {sector.name ?? ""}
                                    </h3>
                                    <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-slate-400">{sector.text ?? ""}</p>
                                    <Link
                                        to="/projects"
                                        className="mt-auto inline-flex w-fit items-center gap-2 pt-6 text-sm font-semibold text-teal-300 transition group-hover:text-amber-400"
                                    >
                                        {c("home.sectors.buttonLabel")}
                                        <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                                    </Link>
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;
