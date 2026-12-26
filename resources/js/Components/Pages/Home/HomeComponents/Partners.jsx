import Reveal from "../../../Shared/Reveal";
import SectionHeading from "../../../Shared/SectionHeading";
import SmartLink from "../../../Shared/SmartLink";
import { useContent } from "../../../../content/ContentProvider";
import { arr, isOn, isVisible } from "../../../../lib/content";

// Partner logos added in the admin; hidden until there is at least one
const Partners = () => {
    const { c } = useContent();
    const partners = arr(c("home.partners.items")).filter((p) => isVisible(p.show) && (p.name || p.logo));
    if (!isOn(c("home.partners.show")) || partners.length === 0) return null;

    return (
        <section className="border-t border-white/5 bg-slate-950 py-20">
            <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <SectionHeading color="white" title={c("home.partners.title")} subtitle={c("home.partners.subtitle")} />
                <div className="mt-12 flex flex-wrap justify-center gap-5">
                    {partners.map((partner, index) => {
                        // White tile: company logos are usually made for a light background
                        const tile = (
                            <>
                                {partner.logo && (
                                    <span className="flex h-28 items-center justify-center rounded-2xl bg-white p-5">
                                        <img src={partner.logo} alt={partner.name ? "" : "Partner logo"} loading="lazy" className="max-h-full max-w-full object-contain" />
                                    </span>
                                )}
                                {partner.name && <span className="mt-3 block text-center text-sm font-semibold break-words text-slate-200">{partner.name}</span>}
                            </>
                        );
                        return (
                            <Reveal key={index} delay={index * 80} className="w-[calc(50%-0.625rem)] sm:w-48">
                                {partner.link ? (
                                    <SmartLink to={partner.link} className="block transition hover:-translate-y-1">
                                        {tile}
                                    </SmartLink>
                                ) : (
                                    tile
                                )}
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Partners;
