import Reveal from "../../../Shared/Reveal";
import SectionHeading from "../../../Shared/SectionHeading";
import Icon from "../../../Shared/Icon";
import { useContent } from "../../../../content/ContentProvider";
import { arr, isOn } from "../../../../lib/content";


const WhyChooseUs = () => {
    const { c } = useContent();
    const reasons = arr(c("about.why.items"));
    if (!isOn(c("about.why.show"))) return null;
    return (
        <section className="relative overflow-hidden bg-[#0b0f14] py-24 lg:py-28">
            <div className="pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/10 blur-3xl" />

            <div className="relative mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <SectionHeading title={c("about.why.title")} subtitle={c("about.why.subtitle")} />

                <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {reasons.map((item, index) => (
                        <Reveal key={index} delay={(index % 3) * 120} className="h-full">
                            <div className="group flex h-full gap-5 rounded-2xl border border-white/10 bg-slate-950/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:shadow-xl hover:shadow-amber-500/5">
                                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-300 ring-1 ring-teal-400/20 transition duration-300 group-hover:bg-amber-500 group-hover:text-slate-950 group-hover:ring-amber-400">
                                    <Icon name={item.icon} className="h-6 w-6" />
                                </span>
                                <div>
                                    <h3 className="text-lg font-semibold text-white">{item.title ?? ""}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.text ?? ""}</p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
