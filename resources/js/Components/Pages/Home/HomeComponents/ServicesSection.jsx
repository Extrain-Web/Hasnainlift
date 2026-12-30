import { Link } from "react-router";
import Reveal from "../../../Shared/Reveal";
import ClassicHeading from "../../../Shared/ClassicHeading";
import Icon from "../../../Shared/Icon";
import { useContent } from "../../../../content/ContentProvider";
import { isOn } from "../../../../lib/content";
import { serviceList } from "../../../../lib/details";

// The services of the Services page, on the Home page
const ServicesSection = () => {
    const { c } = useContent();
    const services = serviceList(c);
    const hasDetails = isOn(c("services.detail.show"));
    if (services.length === 0) return null;

    return (
        <section className="bg-white py-20 lg:py-24">
            <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <ClassicHeading eyebrow={c("home.services.eyebrow")} title={c("home.services.title")} subtitle={c("home.services.subtitle")} />
                <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, index) => (
                        <Reveal key={service.path} delay={(index % 3) * 80} className="h-full">
                            <article className="flex h-full flex-col">
                                {service.image && <img src={service.image} alt="" loading="lazy" className="aspect-[16/10] w-full bg-slate-100 object-cover" />}
                                <h3 className="mt-5 font-classic text-xl leading-snug font-semibold text-ink">{service.title ?? ""}</h3>
                                <p className="mt-2 text-base leading-relaxed text-slate-600">{service.text ?? ""}</p>
                                {hasDetails && (
                                    <Link to={service.path} aria-label={`${c("services.offer.detailsLabel")}: ${service.title ?? ""}`} className="mt-auto inline-flex w-fit items-center gap-2 pt-4 text-base font-medium text-gold underline-offset-4 hover:underline">
                                        {c("services.offer.detailsLabel")}
                                        <Icon name="arrow" className="h-4 w-4" />
                                    </Link>
                                )}
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
