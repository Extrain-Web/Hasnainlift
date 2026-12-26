import Reveal from "../../Shared/Reveal";
import SectionHeading from "../../Shared/SectionHeading";
import { useContent } from "../../../content/ContentProvider";
import { arr, isOn } from "../../../lib/content";

const HowItWorks = ({ className = "" }) => {
    const { c } = useContent();
    const steps = arr(c("services.how.steps"));
    if (!isOn(c("services.how.show")) || steps.length === 0) return null;

    return (
        <section className={`${className} py-20 lg:py-24`}>
            <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <SectionHeading color="teal" title={c("services.how.title")} subtitle={c("services.how.subtitle")} />
                <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {steps.map((step, index) => (
                        <Reveal key={index} delay={index * 120} className="h-full">
                            <div className="relative h-full rounded-3xl border border-white/10 bg-white/[0.03] p-8">
                                <span className="font-heading text-5xl font-black text-amber-400/30">{String(index + 1).padStart(2, "0")}</span>
                                <h3 className="mt-3 text-lg font-semibold text-white">{step.title ?? ""}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.text ?? ""}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
