import { useMemo } from "react";
import Hero from "./HomeComponents/Hero";
import FloorNav from "./HomeComponents/FloorNav";
import ExperienceElevation from "./HomeComponents/ExperienceElevation";
import AboutSection from "./HomeComponents/AboutSection";
import ServicesSection from "./HomeComponents/ServicesSection";
import Collection from "./HomeComponents/Collection";
import FAQ from "./HomeComponents/FAQ";
import TrustedBy from "./HomeComponents/TrustedBy";
import ProjectsSection from "./HomeComponents/ProjectsSection";
import CompletedProjects from "../Projects/CompletedProjects";
import Partners from "./HomeComponents/Partners";
import Reviews from "./HomeComponents/Reviews";
import Presence from "./HomeComponents/Presence";
import { useContent } from "../../../content/ContentProvider";
import { defaults } from "../../../content/schema";
import { arr, isOn } from "../../../lib/content";
import { completedProjects } from "../../../lib/details";
import usePageTitle from "../../../hooks/usePageTitle";

// Every home section the admin can place, by its id in Home > Page Layout & Order
const HomeProjects = () => {
    const { c } = useContent();
    return completedProjects(c).length ? <CompletedProjects home /> : <ProjectsSection asProjects />;
};

const sectionComponents = {
    hero: Hero,
    plan: ExperienceElevation,
    about: AboutSection,
    range: Collection,
    services: ServicesSection,
    projects: HomeProjects,
    faq: FAQ,
    strip: TrustedBy,
    sectors: ProjectsSection,
    partners: Partners,
    reviews: Reviews,
    offices: Presence,
};

// Switch of each section itself (Home > <section> > "Show this section on the website")
const showKeys = {
    hero: "home.hero.show",
    plan: "home.plan.show",
    about: "home.about.show",
    range: "home.range.show",
    services: "home.services.show",
    projects: "home.projects.show",
    faq: "home.faq.show",
    strip: "home.strip.show",
    sectors: "home.sectors.show",
    partners: "home.partners.show",
    reviews: "home.reviews.show",
    offices: "home.offices.show",
};

// Valid, de-duplicated rows of a saved layout list
const cleanRows = (value) => {
    const seen = new Set();
    return arr(value)
        .map((row) => ({ id: String(row.section ?? "").trim(), show: isOn(row.show), floorName: String(row.floorName ?? "").trim() }))
        .filter((row) => {
            if (!sectionComponents[row.id] || seen.has(row.id)) return false;
            seen.add(row.id);
            return true;
        });
};

const Home = () => {
    const { c } = useContent();
    usePageTitle(c("home.seo.title"), c("home.seo.description"));

    const layout = c("home.layout.sections");

    // Visible sections in the admin's order (unknown ids and repeated ids are ignored;
    // an empty or broken layout falls back to the default order)
    const sections = useMemo(() => {
        let rows = cleanRows(layout);
        if (rows.length === 0) rows = cleanRows(defaults["home.layout.sections"]);
        return rows.filter((row) => row.show && isOn(c(showKeys[row.id])));
    }, [layout, c]);

    // Lift button bar: only visible sections that have a name; first = G, then 1, 2, 3 ...
    const floors = useMemo(
        () =>
            sections
                .filter((row) => row.floorName)
                .map((row, i) => ({ id: `home-${row.id}`, label: i === 0 ? "G" : String(i), name: row.floorName })),
        [sections]
    );

    return (
        <div className="bg-slate-950">
            <FloorNav floors={floors}></FloorNav>
            {sections.map((row) => {
                const Section = sectionComponents[row.id];
                return (
                    <div key={row.id} id={`home-${row.id}`}>
                        <Section />
                    </div>
                );
            })}
        </div>
    );
};

export default Home;
