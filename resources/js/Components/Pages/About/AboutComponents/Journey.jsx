import Reveal from "../../../Shared/Reveal";
import SectionHeading from "../../../Shared/SectionHeading";
import { useContent } from "../../../../content/ContentProvider";
import { arr, isOn } from "../../../../lib/content";


const Journey = () => {
    const { c } = useContent();
    const milestones = arr(c("about.process.steps"));
    if (!isOn(c("about.process.show"))) return null;
    return (
        <section className="relative overflow-hidden bg-slate-950 py-24 lg:py-28">
            <div className="relative mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <SectionHeading color="teal" title={c("about.process.title")} subtitle={c("about.process.subtitle")} />

                <div className="relative mx-auto mt-16 max-w-5xl">
                    {/* Center line (shaft) */}
                    <div className="absolute top-0 bottom-0 left-5 w-px bg-gradient-to-b from-teal-400 via-amber-400 to-transparent md:left-1/2" />

                    <div className="space-y-10">
                        {milestones.map((item, index) => {
                            const isLeft = index % 2 === 0;
                            return (
                                <div key={index} className="relative md:grid md:grid-cols-2 md:gap-16">
                                    {/* Floor marker */}
                                    <span className="absolute top-6 left-5 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-2 border-amber-400 bg-slate-950 text-sm font-semibold text-amber-400 shadow-[0_0_20px_rgba(220,174,76,0.4)] md:left-1/2">
                                        {index + 1}
                                    </span>

                                    <Reveal
                                        from={isLeft ? "left" : "right"}
                                        className={`pl-14 md:pl-0 ${isLeft ? "md:col-start-1 md:text-right" : "md:col-start-2"}`}
                                    >
                                        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-teal-400/40 hover:bg-white/[0.05]">
                                            <span className="text-sm font-semibold tracking-[0.2em] text-amber-400 uppercase">{item.label ?? ""}</span>
                                            <h3 className="mt-2 text-xl font-semibold text-white">{item.title ?? ""}</h3>
                                            <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.text ?? ""}</p>
                                        </div>
                                    </Reveal>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Journey;
