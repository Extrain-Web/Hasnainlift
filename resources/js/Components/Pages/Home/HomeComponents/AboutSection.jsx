import { useState } from "react";
import Reveal from "../../../Shared/Reveal";
import Icon from "../../../Shared/Icon";
import SmartLink from "../../../Shared/SmartLink";
import CountUp from "../../../Shared/CountUp";
import { useContent } from "../../../../content/ContentProvider";
import { arr, num, isOn } from "../../../../lib/content";


const AboutSection = ({ showKey = "home.about.show" }) => {
    const { c } = useContent();
    const phases = arr(c("home.about.phases"));
    const stats = arr(c("home.about.stats"));
    const [active, setActive] = useState(1);
    const current = phases.length ? Math.min(active, phases.length - 1) : 0;
    const phase = phases[current] ?? {};

    const prev = () => phases.length && setActive((current - 1 + phases.length) % phases.length);
    const next = () => phases.length && setActive((current + 1) % phases.length);

    if (!isOn(c(showKey))) return null;
    return (
        <section className="relative overflow-hidden bg-slate-950 py-24 lg:py-28">
            <div className="pointer-events-none absolute top-1/3 -right-40 h-[500px] w-[500px] rounded-full bg-teal-500/10 blur-3xl" />

            <div className="relative mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <div className="rounded-[2rem] border border-white/10 bg-white/[0.02] p-6 shadow-2xl shadow-black/40 sm:p-10 lg:p-14">
                    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                        {/* Left: text */}
                        <div>
                            <Reveal from="left">
                                <span className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-400">{c("home.about.eyebrow")}</span>
                                <h2 className="mt-3 text-3xl font-semibold tracking-wide text-white uppercase sm:text-4xl">
                                    {c("home.about.title")}
                                </h2>
                                <p className="mt-3 text-lg text-teal-300">{c("home.about.subtitle")}</p>
                            </Reveal>

                            <Reveal from="left" delay={100}>
                                <p className="mt-5 text-[15px] leading-relaxed text-slate-300">
                                    {c("home.about.text")}
                                </p>
                            </Reveal>

                            {/* Phase highlight box */}
                            <Reveal from="left" delay={200}>
                                {phases.length > 0 && (
                                <div
                                    key={current}
                                    className="animate-fade-in mt-6 rounded-2xl border-l-4 border-amber-500 bg-white/[0.04] p-5 text-sm leading-relaxed text-slate-300"
                                >
                                    <span className="font-semibold text-amber-400">
                                        0{current + 1} / {phase.title ?? ""}:
                                    </span>{" "}
                                    {phase.text ?? ""}
                                </div>
                                )}
                            </Reveal>

                            {/* Stats */}
                            <Reveal delay={300}>
                                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                                    {stats.map((stat, i) => (
                                        <div key={i}>
                                            <p className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                                                <CountUp to={num(stat.number)} suffix={stat.suffix ?? ""} />
                                            </p>
                                            <p className="mt-1 text-xs text-slate-400 sm:text-sm">{stat.label ?? ""}</p>
                                        </div>
                                    ))}
                                </div>
                            </Reveal>

                            <Reveal delay={400}>
                                <div className="mt-8 flex items-center gap-3">
                                    <SmartLink
                                        to={c("home.about.buttonLink")}
                                        className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-amber-400 hover:bg-amber-500 hover:text-slate-950"
                                    >
                                        {c("home.about.buttonLabel")}
                                        <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                                    </SmartLink>
                                    <button
                                        type="button"
                                        aria-label="Previous phase"
                                        onClick={prev}
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-teal-400 hover:text-teal-300"
                                    >
                                        <Icon name="left" />
                                    </button>
                                    <button
                                        type="button"
                                        aria-label="Next phase"
                                        onClick={next}
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-teal-400 hover:text-teal-300"
                                    >
                                        <Icon name="right" />
                                    </button>
                                </div>
                            </Reveal>
                        </div>

                        {/* Right: image + phase selector */}
                        <Reveal from="right" delay={150}>
                            <div className="relative h-72 overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/50 sm:h-96">
                                {phase.image && (
                                <img
                                    key={phase.image}
                                    src={phase.image}
                                    alt={phase.title ?? ""}
                                    loading="lazy"
                                    decoding="async"
                                    className="animate-fade-in absolute inset-0 h-full w-full object-cover"
                                />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                                <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/70 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md">
                                    <Icon name="gear" className="h-4 w-4 animate-spin text-amber-400 [animation-duration:6s]" />
                                    {phase.badge ?? ""}
                                </span>
                            </div>

                            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-500">
                                    {c("home.about.processLabel")}
                                </p>
                                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                                    {phases.map((item, index) => {
                                        const isActive = index === current;
                                        return (
                                            <button
                                                key={index}
                                                type="button"
                                                onClick={() => setActive(index)}
                                                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm font-semibold transition-all duration-300 ${
                                                    isActive
                                                        ? "border-amber-400 bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30"
                                                        : "border-white/10 text-slate-300 hover:border-white/30 hover:text-white"
                                                }`}
                                            >
                                                <span
                                                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                                                        isActive ? "bg-slate-950/20" : "bg-white/10"
                                                    }`}
                                                >
                                                    {index + 1}
                                                </span>
                                                {item.title ?? ""}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
