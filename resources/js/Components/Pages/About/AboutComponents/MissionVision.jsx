import Reveal from "../../../Shared/Reveal";
import SectionHeading from "../../../Shared/SectionHeading";
import Icon from "../../../Shared/Icon";
import { useContent } from "../../../../content/ContentProvider";
import { arr, isOn } from "../../../../lib/content";


const MissionVision = () => {
    const { c } = useContent();
    const items = arr(c("about.values.items"));
    if (!isOn(c("about.values.show"))) return null;
    return (
        <section className="relative overflow-hidden bg-[#0b0f14] py-24 lg:py-28">
            <div className="relative mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <SectionHeading title={c("about.values.title")} subtitle={c("about.values.subtitle")} />

                <div className="mt-14 grid gap-6 md:grid-cols-3">
                    {items.map((item, index) => (
                        <Reveal key={index} delay={index * 150} className="h-full">
                            <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-white/25">
                                {/* Hover glow */}
                                <div
                                    className={`pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full opacity-0 blur-3xl transition duration-500 group-hover:opacity-100 ${
                                        item.color === "amber" ? "bg-amber-500/25" : "bg-teal-500/25"
                                    }`}
                                />
                                <span
                                    className={`relative flex h-14 w-14 items-center justify-center rounded-2xl ring-1 transition duration-500 group-hover:scale-110 group-hover:rotate-6 ${
                                        item.color === "amber"
                                            ? "bg-amber-500/10 text-amber-400 ring-amber-400/30"
                                            : "bg-teal-500/10 text-teal-300 ring-teal-400/30"
                                    }`}
                                >
                                    <Icon name={item.icon} className="h-7 w-7" />
                                </span>
                                <h3 className="relative mt-6 text-xl font-semibold text-white">{item.title ?? ""}</h3>
                                <p className="relative mt-3 leading-relaxed text-slate-400">{item.text ?? ""}</p>
                                <span className="relative mt-6 block font-heading text-5xl font-semibold text-white/5">
                                    0{index + 1}
                                </span>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MissionVision;
