import Reveal from "../../Shared/Reveal";
import SectionHeading from "../../Shared/SectionHeading";
import ClassicHeading from "../../Shared/ClassicHeading";
import Icon from "../../Shared/Icon";
import { useContent } from "../../../content/ContentProvider";
import { Link } from "react-router";
import { num } from "../../../lib/content";
import { completedProjects } from "../../../lib/details";

// Finished installations added in the admin; hidden until there is at least one
// home = the shorter version on the Home page
const CompletedProjects = ({ home = false }) => {
    const { c } = useContent();
    const all = completedProjects(c);
    const projects = home ? all.slice(0, num(c("home.projects.count")) || 6) : all;
    const from = home ? "home.projects" : "projects.completed";
    const Heading = home ? ClassicHeading : SectionHeading;
    // Classic white look on Home, dark cards on the Projects page
    const look = home
        ? { card: "border-line bg-white", name: "font-classic text-xl text-ink", lift: "text-gold", muted: "text-slate-600", link: "hover:text-ink", pin: "text-gold", year: "bg-white text-ink", photo: "bg-slate-100" }
        : { card: "rounded-3xl border-white/10 bg-white/[0.03]", name: "text-lg text-white", lift: "text-amber-400", muted: "text-slate-400", link: "text-slate-300 hover:text-teal-300", pin: "text-teal-300", year: "rounded-full bg-amber-500 text-slate-950", photo: "bg-slate-900" };
    if (projects.length === 0) return null;

    return (
        <section className={`py-20 lg:py-24 ${home ? "bg-paper" : ""}`}>
            <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <Heading eyebrow={home ? c("home.projects.eyebrow") : undefined} title={c(`${from}.title`)} subtitle={c(`${from}.subtitle`)} />
                <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, index) => (
                        <Reveal key={index} delay={(index % 3) * 100} className="h-full">
                            <article className={`group flex h-full flex-col overflow-hidden border ${look.card}`}>
                                <div className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden text-slate-500 ${look.photo}`}>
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
                                        <span className={`absolute top-4 right-4 px-3 py-1 text-xs font-bold ${look.year}`}>{project.year}</span>
                                    )}
                                </div>
                                <div className="flex-1 p-6">
                                    <h3 className={`font-semibold break-words ${look.name}`}>{project.name ?? ""}</h3>
                                    {project.lift && <p className={`mt-1 text-sm ${look.lift}`}>{project.lift}</p>}
                                    {project.address && (
                                        <a
                                            href={`https://maps.google.com/?q=${encodeURIComponent(project.address)}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className={`mt-3 flex items-start gap-2 text-sm ${home ? look.muted : ""} ${look.link}`}
                                        >
                                            <Icon name="pin" className={`mt-0.5 h-4 w-4 shrink-0 ${look.pin}`} />
                                            {project.address}
                                        </a>
                                    )}
                                    {project.text && <p className={`mt-3 text-sm leading-relaxed ${look.muted}`}>{project.text}</p>}
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>
                {home && c("home.projects.buttonLabel") && (
                    <div className="mt-12 text-center">
                        <Link to="/projects" className="inline-flex rounded-sm border border-ink px-8 py-3.5 text-base font-medium text-ink transition-colors hover:bg-ink hover:text-white">
                            {c("home.projects.buttonLabel")}
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
};

export default CompletedProjects;
