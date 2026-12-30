import { Link } from "react-router";
import Reveal from "../../../Shared/Reveal";
import ClassicHeading from "../../../Shared/ClassicHeading";
import Icon from "../../../Shared/Icon";
import { useContent } from "../../../../content/ContentProvider";
import { arr, num } from "../../../../lib/content";

// asProjects = shown in place of "Our Projects" until the first finished project is added
const ProjectsSection = ({ asProjects = false }) => {
    const { c } = useContent();
    const count = num(c("home.sectors.count")) || 4;
    const featured = arr(c("sectors.items")).slice(0, count);
    if (featured.length === 0) return null;
    return (
        <section className={`${asProjects ? "bg-paper" : "bg-white"} py-20 lg:py-24`}>
            <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <ClassicHeading
                    eyebrow={asProjects ? c("home.projects.eyebrow") : ""}
                    title={c(asProjects ? "home.projects.title" : "home.sectors.title")}
                    subtitle={c(asProjects ? "home.projects.emptySubtitle" : "home.sectors.subtitle")}
                />
                <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                    {featured.map((sector, index) => (
                        <Reveal key={index} delay={index * 80} className="h-full">
                            <article className="flex h-full flex-col">
                                <img src={sector.image} alt={sector.name ?? ""} loading="lazy" className="aspect-[4/3] w-full bg-slate-100 object-cover" />
                                <h3 className="mt-5 font-classic text-xl leading-snug font-semibold text-ink">{sector.name ?? ""}</h3>
                                <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-slate-600">{sector.text ?? ""}</p>
                                <Link to="/projects" className="mt-auto inline-flex w-fit items-center gap-2 pt-4 text-sm font-medium text-gold underline-offset-4 hover:underline">
                                    {c("home.sectors.buttonLabel")}
                                    <Icon name="arrow" className="h-4 w-4" />
                                </Link>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;
