import { useState } from "react";
import Reveal from "../../../Shared/Reveal";
import SectionHeading from "../../../Shared/SectionHeading";
import Icon from "../../../Shared/Icon";
import BangladeshMap from "../../../Shared/BangladeshMap";
import { useContent } from "../../../../content/ContentProvider";
import { arr, isYes, isOn } from "../../../../lib/content";

// prefix: which page's heading fields to use ("home" or "contact")
const Presence = ({ prefix = "home" }) => {
    const { c } = useContent();
    const email = c("global.contact.email");
    const offices = arr(c("offices.items")).map((item) => ({
        ...item,
        name: item.name ?? "",
        hq: isYes(item.hq),
        address: item.address ?? "",
        phone: item.phone ?? "",
    }));
    const [selected, setActive] = useState(0);
    const active = Math.min(selected, Math.max(offices.length - 1, 0));
    const office = offices[active];
    if (!isOn(c(`${prefix}.offices.show`))) return null;
    if (!office) return null;
    const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(office.address)}&z=14&output=embed`;

    return (
        <section className="relative overflow-hidden bg-slate-950 py-24 lg:py-28">
            <div className="relative mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <SectionHeading
                    color="teal"
                    title={c(`${prefix}.offices.title`)}
                    subtitle={c(`${prefix}.offices.subtitle`)}
                />

                <div className="mt-14 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
                    {/* Map with division borders */}
                    <Reveal from="left">
                        <BangladeshMap offices={offices} active={active} onSelect={setActive} />
                    </Reveal>

                    {/* Division tabs + office card */}
                    <Reveal from="right" delay={150}>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                            {offices.map((item, index) => {
                                const isActive = index === active;
                                return (
                                    <button
                                        key={index}
                                        type="button"
                                        onClick={() => setActive(index)}
                                        className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-sm transition-all duration-300 ${
                                            isActive
                                                ? "border-teal-400 bg-teal-500/15 text-white shadow-lg shadow-teal-500/10"
                                                : "border-white/10 text-slate-400 hover:border-white/30 hover:text-white"
                                        }`}
                                    >
                                        <span className="flex items-center gap-2">
                                            <span className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-teal-300" : "bg-slate-500"}`} />
                                            {item.name}
                                        </span>
                                        {item.hq && (
                                            <span className="rounded bg-amber-500/20 px-1.5 text-[10px] font-bold text-amber-400">{c("contact.offices.hqChip")}</span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        <div key={`${office.name}-${active}`} className="animate-fade-in mt-5 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] shadow-2xl shadow-black/40">
                            <div className="relative h-56">
                                <iframe
                                    title={`${office.name} office map`}
                                    src={mapUrl}
                                    loading="lazy"
                                    className="h-full w-full border-0 [filter:invert(0.9)_hue-rotate(180deg)_saturate(0.6)]"
                                />
                                <span className="absolute top-4 left-4 rounded-lg border border-amber-500/50 bg-slate-950/85 px-3 py-1 text-xs font-semibold text-amber-400 backdrop-blur">
                                    {office.hq ? c("contact.offices.hqBadge") : `${office.name} ${c("contact.offices.salesBadge")}`}
                                </span>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold tracking-wide text-white uppercase">{office.name} {c("contact.offices.divisionSuffix")}</h3>
                                <p className="mt-3 flex items-center gap-2 text-sm text-slate-400">
                                    <Icon name="pin" className="h-4 w-4 text-teal-300" /> {office.address}
                                </p>
                                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
                                    <a href={`tel:${office.phone}`} className="flex items-center gap-2 hover:text-teal-300">
                                        <Icon name="phone" className="h-4 w-4 text-teal-300" /> {office.phone}
                                    </a>
                                    <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-teal-300">
                                        <Icon name="mail" className="h-4 w-4 text-teal-300" /> {email}
                                    </a>
                                </div>
                                <p className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-sm font-medium text-amber-400">
                                    <Icon name="check" className="h-4 w-4" /> {c("contact.offices.responseText")}
                                </p>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};

export default Presence;
