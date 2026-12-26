import PageHero from "../../Shared/PageHero";
import CTABanner from "../../Shared/CTABanner";
import OurStory from "./AboutComponents/OurStory";
import MissionVision from "./AboutComponents/MissionVision";
import Journey from "./AboutComponents/Journey";
import WhyChooseUs from "./AboutComponents/WhyChooseUs";
import Team from "./AboutComponents/Team";
import AboutSection from "../Home/HomeComponents/AboutSection";
import { useContent } from "../../../content/ContentProvider";
import { isOn } from "../../../lib/content";
import usePageTitle from "../../../hooks/usePageTitle";

const About = () => {
    const { c } = useContent();
    usePageTitle(c("about.seo.title"), c("about.seo.description"));
    const heroOn = isOn(c("about.hero.show"));
    return (
        <div className={`bg-slate-950 ${heroOn ? "" : "pt-24"}`}>
            {heroOn && (
                <PageHero
                    eyebrow={c("about.hero.eyebrow")}
                    title={c("about.hero.title")}
                    highlight={c("about.hero.highlight")}
                    subtitle={c("about.hero.subtitle")}
                    image={c("about.hero.image")}
                    crumb={c("about.hero.crumb")}
                />
            )}
            <OurStory />
            <MissionVision />
            <Journey />
            {/* Facility tour (same section as the Home page) */}
            <AboutSection showKey="about.facility.show" />
            <WhyChooseUs />
            <Team />
            {isOn(c("about.cta.show")) && <CTABanner title={c("about.cta.title")} text={c("about.cta.text")} />}
        </div>
    );
};

export default About;
