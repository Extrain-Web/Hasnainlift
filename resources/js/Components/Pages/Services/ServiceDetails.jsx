import { useParams } from "react-router";
import DetailPage from "../../Shared/DetailPage";
import NotFound from "../NotFound/NotFound";
import HowItWorks from "./HowItWorks";
import { useContent } from "../../../content/ContentProvider";
import { isOn, lines } from "../../../lib/content";
import { pictures, serviceList } from "../../../lib/details";

const ServiceDetails = () => {
    const { c } = useContent();
    const { slug } = useParams();
    const all = serviceList(c);
    const at = all.findIndex((s) => s.slug === slug);
    if (at < 0 || !isOn(c("services.detail.show"))) return <NotFound />;
    const service = all[at];
    // The services that come next in the list
    const related = [...all.slice(at + 1), ...all.slice(0, at)].slice(0, 2);

    return (
        <DetailPage
            key={slug}
            title={service.title ?? ""}
            icon={service.icon}
            summary={service.text}
            images={pictures(service)}
            details={lines(service.details)}
            features={lines(service.features)}
            specs={[]}
            parent={{ path: "/services", label: c("services.hero.crumb") || "Services" }}
            labels={{
                overview: c("services.detail.overview"),
                features: c("services.detail.features"),
                related: c("services.detail.related"),
                inquire: c("services.detail.buttonLabel"),
            }}
            related={related.map((s) => ({ path: s.path, title: s.title ?? "", text: s.text, image: s.image }))}
        >
            <HowItWorks className="border-y border-white/10 bg-[#0b0f14]" />
        </DetailPage>
    );
};

export default ServiceDetails;
