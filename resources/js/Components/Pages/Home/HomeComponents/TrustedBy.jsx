import SectionHeading from "../../../Shared/SectionHeading";
import { useContent } from "../../../../content/ContentProvider";
import { arr, isOn } from "../../../../lib/content";

// Scrolling strip of the building types we work with
const TrustedBy = () => {
    const { c } = useContent();
    const sectors = arr(c("sectors.items"));
    if (!isOn(c("home.strip.show"))) return null;
    if (sectors.length === 0) return null;
    const track = [...sectors, ...sectors, ...sectors];
    return (
        <section className="relative overflow-hidden border-t border-white/5 bg-slate-950 py-20">
            <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <SectionHeading
                    color="white"
                    title={c("home.strip.title")}
                    subtitle={c("home.strip.subtitle")}
                />
            </div>

            {/* Infinite scrolling strip — pauses on hover */}
            <div className="relative mt-12 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
                <div className="flex w-max animate-marquee gap-6 hover:[animation-play-state:paused]">
                    {track.map((sector, index) => (
                        <div
                            key={index}
                            className="flex h-20 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] px-8 font-heading text-lg font-semibold tracking-wide text-slate-200 transition duration-300 hover:-translate-y-1 hover:border-amber-400/50 hover:text-amber-400"
                        >
                            {sector.name ?? ""}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustedBy;
