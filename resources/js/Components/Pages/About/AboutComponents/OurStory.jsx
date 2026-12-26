import Reveal from "../../../Shared/Reveal";
import CountUp from "../../../Shared/CountUp";
import Icon from "../../../Shared/Icon";
import { useContent } from "../../../../content/ContentProvider";
import { arr, num, isOn } from "../../../../lib/content";


const OurStory = () => {
    const { c } = useContent();
    const stats = arr(c("about.story.stats"));
    const highlights = arr(c("about.story.highlights"));
    if (!isOn(c("about.story.show"))) return null;
    return (
        <section className="relative overflow-hidden bg-slate-950 py-24 lg:py-28">
            <div className="pointer-events-none absolute top-20 -left-40 h-[500px] w-[500px] rounded-full bg-teal-500/10 blur-3xl" />

            <div className="relative mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
                    {/* Image collage */}
                    <Reveal from="left">
                        <div className="relative h-[460px] sm:h-[520px]">
                            <div className="absolute top-0 left-0 h-[78%] w-[72%] overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/50">
                                <img src={c("about.story.image1")} alt={c("about.story.image1Alt")} className="h-full w-full object-cover transition duration-700 hover:scale-105" />
                            </div>
                            <div className="absolute right-0 bottom-0 h-[55%] w-[55%] overflow-hidden rounded-3xl border-4 border-slate-950 shadow-2xl shadow-black/60">
                                <img src={c("about.story.image2")} alt={c("about.story.image2Alt")} className="h-full w-full object-cover transition duration-700 hover:scale-105" />
                            </div>

                            {/* Floating experience badge */}
                            <div className="absolute bottom-6 left-4 flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/90 p-4 pr-6 shadow-2xl backdrop-blur-xl sm:left-8">
                                <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950">
                                    <Icon name="award" className="h-7 w-7" />
                                </span>
                                <span>
                                    <span className="block font-heading text-2xl font-semibold text-white">{c("about.story.badgeTitle")}</span>
                                    <span className="text-sm text-slate-400">{c("about.story.badgeText")}</span>
                                </span>
                            </div>
                        </div>
                    </Reveal>

                    {/* Text */}
                    <div>
                        <Reveal from="right">
                            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-400">{c("about.story.eyebrow")}</span>
                            <h2 className="mt-3 text-3xl leading-tight font-semibold text-white sm:text-4xl">
                                {c("about.story.title")}{" "}
                                <span className="text-teal-300">{c("about.story.highlight")}</span>
                            </h2>
                        </Reveal>

                        <Reveal from="right" delay={100}>
                            <p className="mt-6 leading-relaxed text-slate-300">
                                {c("about.story.paragraph1")}
                            </p>
                            <p className="mt-4 leading-relaxed text-slate-400">
                                {c("about.story.paragraph2")}
                            </p>
                        </Reveal>

                        <Reveal from="right" delay={200}>
                            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                                {highlights.map((item, i) => (
                                    <li key={i} className="flex items-start gap-2 text-sm text-slate-200">
                                        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
                                        {item.text ?? ""}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    </div>
                </div>

                {/* Stats strip */}
                <div className="mt-20 mx-auto max-w-4xl grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {stats.map((stat, index) => (
                        <Reveal key={index} delay={index * 100}>
                            <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center transition hover:-translate-y-1 hover:border-amber-400/40">
                                <p className="font-heading text-3xl font-semibold text-white sm:text-4xl">
                                    <CountUp to={num(stat.number)} suffix={stat.suffix ?? ""} />
                                </p>
                                <p className="mt-2 text-sm text-slate-400">{stat.label ?? ""}</p>
                                <div className="mx-auto mt-4 h-0.5 w-8 rounded-full bg-amber-400/60 transition-all duration-500 group-hover:w-16" />
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OurStory;
