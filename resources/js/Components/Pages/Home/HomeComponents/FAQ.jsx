import { useState } from "react";
import Reveal from "../../../Shared/Reveal";
import SectionHeading from "../../../Shared/SectionHeading";
import Icon from "../../../Shared/Icon";
import { useContent } from "../../../../content/ContentProvider";
import { arr, isVisible, isOn } from "../../../../lib/content";


const FAQItem = ({ item, index, isOpen, onToggle }) => (
    <div
        className={`rounded-2xl border transition-all duration-300 ${
            isOpen
                ? "border-teal-400/60 bg-teal-500/[0.07] shadow-lg shadow-teal-500/10"
                : "border-white/10 bg-white/[0.03] hover:border-white/25"
        }`}
    >
        <button type="button" onClick={onToggle} className="flex w-full items-center gap-4 p-5 text-left">
            <span className="rounded-md border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 font-mono text-xs font-bold text-amber-400">
                {String(index + 1).padStart(2, "0")}
            </span>
            <span className="flex-1 font-semibold text-white">{item.question ?? ""}</span>
            <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen ? "rotate-180 border-teal-400 bg-teal-500 text-white" : "border-white/20 text-amber-400"
                }`}
            >
                <Icon name="down" />
            </span>
        </button>
        {/* Smooth open / close */}
        <div className={`grid transition-all duration-500 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <div className="overflow-hidden">
                <p className="px-5 pb-5 pl-[4.25rem] text-sm leading-relaxed text-slate-300">{item.answer ?? ""}</p>
            </div>
        </div>
    </div>
);

// prefix: which page's heading fields to use ("home" or "contact")
const FAQ = ({ prefix = "home" }) => {
    const { c } = useContent();
    const faqs = arr(c("faq.items")).filter((item) => isVisible(item.visible));
    const [open, setOpen] = useState(0);
    const half = Math.ceil(faqs.length / 2);
    const columns = [faqs.slice(0, half), faqs.slice(half)];

    if (!isOn(c(`${prefix}.faq.show`))) return null;
    return (
        <section className="relative overflow-hidden bg-slate-950 py-24 lg:py-28">
            <div className="relative mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <SectionHeading title={c(`${prefix}.faq.title`)} subtitle={c(`${prefix}.faq.subtitle`)} />

                <div className="mt-14 grid gap-4 lg:grid-cols-2 lg:gap-6">
                    {columns.map((column, columnIndex) => (
                        <div key={columnIndex} className="flex flex-col gap-4">
                            {column.map((item, i) => {
                                const index = columnIndex * half + i;
                                return (
                                    <Reveal key={item.question ?? ""} from={columnIndex === 0 ? "left" : "right"} delay={i * 80}>
                                        <FAQItem
                                            item={item}
                                            index={index}
                                            isOpen={open === index}
                                            onToggle={() => setOpen(open === index ? null : index)}
                                        />
                                    </Reveal>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
