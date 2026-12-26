import PageHero from "../../Shared/PageHero";
import ContactCards from "./ContactComponents/ContactCards";
import ContactForm from "./ContactComponents/ContactForm";
import Presence from "../Home/HomeComponents/Presence";
import { useContent } from "../../../content/ContentProvider";
import { isOn } from "../../../lib/content";
import usePageTitle from "../../../hooks/usePageTitle";
import FAQ from "../Home/HomeComponents/FAQ";

const Contact = () => {
    const { c } = useContent();
    usePageTitle(c("contact.seo.title"), c("contact.seo.description"));
    const heroOn = isOn(c("contact.hero.show"));
    return (
        <div className={`bg-slate-950 ${heroOn ? "" : "pt-24"}`}>
            {heroOn && (
                <PageHero
                    eyebrow={c("contact.hero.eyebrow")}
                    title={c("contact.hero.title")}
                    highlight={c("contact.hero.highlight")}
                    subtitle={c("contact.hero.subtitle")}
                    image={c("contact.hero.image")}
                    crumb={c("contact.hero.crumb")}
                />
            )}
            <ContactCards />
            <ContactForm />
            {/* Division offices map (same section as the Home page) */}
            <Presence prefix="contact" />
            <FAQ prefix="contact" />
        </div>
    );
};

export default Contact;
