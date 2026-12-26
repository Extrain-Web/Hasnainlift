import Reveal from "../../Shared/Reveal";
import SectionHeading from "../../Shared/SectionHeading";
import Icon from "../../Shared/Icon";
import { useContent } from "../../../content/ContentProvider";
import { arr, isOn, isVisible } from "../../../lib/content";

// Finished installations added in the admin; hidden until there is at least one
const CompletedProjects = () => {
    const { c } = useContent();
    const projects = arr(c("projects.completed.items")).filter((p) => isVisible(p.show) && (p.name || p.image));
    if (!isOn(c("projects.completed.show")) || projects.length === 0) return null;

    return (
        <section className="py-20 lg:py-24">
            <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <SectionHeading title={c("projects.completed.title")} subtitle={c("projects.completed.subtitle")} />
                <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, index) => (
                        <Reveal key={index} delay={(index % 3) * 100} className="h-full">
                            <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
                                <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-slate-900 text-slate-600">
                                    {project.image ? (
                                        <img
                                            src={project.image}
                                            alt={project.name ?? ""}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                        />
                                    ) : (
                                        <Icon name="building" className="h-14 w-14" />
                                    )}
                                    {project.year && (
                                        <span className="absolute top-4 right-4 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-slate-950">{project.year}</span>
                                    )}
                                </div>
                                <div className="flex-1 p-6">
                                    <h3 className="text-lg font-semibold break-words text-white">{project.name ?? ""}</h3>
                                    {project.lift && <p className="mt-1 text-sm text-amber-400">{project.lift}</p>}
                                    {project.address && (
                                        <a
                                            href={`https://maps.google.com/?q=${encodeURIComponent(project.address)}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="mt-3 flex items-start gap-2 text-sm text-slate-300 hover:text-teal-300"
                                        >
                                            <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
                                            {project.address}
                                        </a>
                                    )}
                                    {project.text && <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.text}</p>}
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CompletedProjects;
