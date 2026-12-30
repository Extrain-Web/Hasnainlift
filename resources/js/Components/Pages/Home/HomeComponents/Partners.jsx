import Reveal from "../../../Shared/Reveal";
import ClassicHeading from "../../../Shared/ClassicHeading";
import SmartLink from "../../../Shared/SmartLink";
import { useContent } from "../../../../content/ContentProvider";
import { arr, isOn, isVisible } from "../../../../lib/content";

// Partner logos added in the admin; hidden until there is at least one
const Partners = () => {
    const { c } = useContent();
    const partners = arr(c("home.partners.items")).filter((p) => isVisible(p.show) && (p.name || p.logo));
    if (!isOn(c("home.partners.show")) || partners.length === 0) return null;

    return (
        <section className="border-t border-line bg-white py-20 lg:py-24">
            <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <ClassicHeading eyebrow={c("home.partners.eyebrow")} title={c("home.partners.title")} subtitle={c("home.partners.subtitle")} />
                <Reveal className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-8 sm:gap-x-12 lg:gap-x-16">
                    {partners.map((partner, index) => {
                        const mark = partner.logo ? (
                            <img src={partner.logo} alt={partner.name || "Partner logo"} loading="lazy" className="h-16 w-28 object-contain sm:h-20 sm:w-36" />
                        ) : (
                            <span className="font-classic text-xl font-semibold break-words text-ink">{partner.name}</span>
                        );
                        return partner.link ? (
                            <SmartLink key={index} to={partner.link} className="transition-opacity hover:opacity-70">
                                {mark}
                            </SmartLink>
                        ) : (
                            <div key={index}>{mark}</div>
                        );
                    })}
                </Reveal>
            </div>
        </section>
    );
};

export default Partners;
