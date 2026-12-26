import Reveal from "../../../Shared/Reveal";
import SectionHeading from "../../../Shared/SectionHeading";
import Icon from "../../../Shared/Icon";
import { useContent } from "../../../../content/ContentProvider";
import { arr, isOn, isVisible } from "../../../../lib/content";

// Team members added in the admin; the section stays hidden until there is at least one
const Team = () => {
    const { c } = useContent();
    const members = arr(c("about.team.items")).filter((m) => isVisible(m.show) && (m.name || m.photo));
    if (!isOn(c("about.team.show")) || members.length === 0) return null;

    return (
        <section className="py-20 lg:py-24">
            <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <SectionHeading color="teal" title={c("about.team.title")} subtitle={c("about.team.subtitle")} />
                <div className="mt-14 flex flex-wrap justify-center gap-6">
                    {members.map((member, index) => (
                        <Reveal key={index} delay={(index % 4) * 80} className="w-[calc(50%-0.75rem)] sm:w-56 lg:w-60">
                            <article className="h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
                                <div className="flex aspect-[4/5] items-center justify-center bg-slate-900 text-slate-600">
                                    {member.photo ? (
                                        <img src={member.photo} alt={member.name ?? ""} loading="lazy" className="h-full w-full object-cover object-top" />
                                    ) : (
                                        <Icon name="users" className="h-14 w-14" />
                                    )}
                                </div>
                                <div className="p-4 text-center sm:p-5">
                                    <h3 className="font-semibold break-words text-white">{member.name ?? ""}</h3>
                                    {member.role && <p className="mt-1 text-sm text-amber-400">{member.role}</p>}
                                    {member.text && <p className="mt-2 text-sm leading-relaxed text-slate-400">{member.text}</p>}
                                    {member.phone && (
                                        <a href={`tel:${String(member.phone).replace(/[^\d+]/g, "")}`} className="mt-3 inline-block py-1 text-sm text-teal-300 hover:text-white">
                                            {member.phone}
                                        </a>
                                    )}
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;
