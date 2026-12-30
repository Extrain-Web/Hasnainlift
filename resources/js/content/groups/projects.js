import { img, text, list, it, section, heroSection, seoSection, ctaSection, headingFields, iconField } from "../helpers";

const SECTOR_HELP = "Also appears on the Home page (building strip and cards).";

export default {
    id: "projects",
    label: "Projects Page",
    description: "Building sectors we serve. The sector list is also used on the Home page.",
    sections: [
        heroSection("projects", {
            image: img("photo-1758448511533-e1502259fff6", 2000),
            eyebrow: "Projects & Sectors",
            title: "The Right Lift for",
            highlight: "Every Kind of Building",
            subtitle:
                "From family homes to hospitals and high-rise towers, we plan, install and maintain lifts that suit how your building is really used.",
            crumb: "Projects",
        }),
        section("completed", "Completed Projects", [
            ...headingFields("projects.completed", "Completed Projects", "Lifts we have installed and handed over."),
            list(
                "projects.completed.items",
                "Projects",
                [],
                [
                    it("name", "Project or building name"),
                    it("image", "Photo", "image"),
                    it("address", "Address", "text", "Clicking it opens Google Maps."),
                    it("lift", "Lift details", "text", "Optional, e.g. 2 passenger lifts, 10 floors"),
                    it("year", "Year", "text", "Optional, e.g. 2026"),
                    it("text", "Short text", "textarea", "Optional."),
                    it("show", "Show on website", "toggle"),
                ],
                { itemTitleKey: "name", itemLabel: "Project", help: "The section appears on the Projects page as soon as one project is added." }
            ),
        ]),
        section("sectors", "Sectors We Serve", [
            ...headingFields("projects.sectors", "Where Our Lifts Serve", "Six kinds of buildings, one standard — safe, smooth and dependable."),
            text("projects.sectors.quoteLabel", "Card link label", "Get a Quote"),
            list(
                "sectors.items",
                "Sectors",
                [
                    {
                        name: "Residential Buildings",
                        tagline: "Apartments, towers & private homes",
                        text: "Quiet, smooth and reliable lifts that make everyday life easier for families — from compact home lifts for villas and duplexes to passenger lifts for high-rise apartment towers.",
                        points: "Passenger & home lifts\nSilent, vibration-free ride\nSpace-saving designs",
                        image: img("photo-1758193017781-e3aee6c3e359", 1200),
                    },
                    {
                        name: "Offices & Commercial Towers",
                        tagline: "Where first impressions are made",
                        text: "Fast, energy-efficient lifts and elegant cabins that keep busy workplaces moving and give every visitor a great first impression of your building.",
                        points: "High-speed passenger lifts\nSmart traffic planning\nPremium cabin finishes",
                        image: img("photo-1758448721149-aa0ce8e1b2c9", 1200),
                    },
                    {
                        name: "Hospitals & Healthcare",
                        tagline: "Gentle, precise and always available",
                        text: "Spacious bed and stretcher lifts with smooth levelling and dependable emergency support, built for the places where every minute matters.",
                        points: "Bed & stretcher lifts\nPrecise floor levelling\n24/7 emergency service",
                        image: img("photo-1630699144323-44f9852a1602", 1200),
                    },
                    {
                        name: "Factories & Warehouses",
                        tagline: "Heavy-duty lifting, every single day",
                        text: "Strong cargo and goods lifts engineered for heavy loads, long working hours and demanding industrial conditions — with easy-to-service components.",
                        points: "Heavy-duty cargo lifts\nCustom load capacity\nMaintenance contracts",
                        image: img("photo-1547630824-eed1be6a27b0", 1200),
                    },
                    {
                        name: "Malls & Hotels",
                        tagline: "Comfort for thousands of guests",
                        text: "Eye-catching capsule lifts that turn every ride into part of the experience while handling heavy daily crowds with ease.",
                        points: "Panoramic capsule lifts\nGlass-cabin designs\nDesigner interiors",
                        image: img("photo-1565417814737-6b4097de8a3a", 1200),
                    },
                    {
                        name: "Government & Education",
                        tagline: "Safe, durable and built to last",
                        text: "Robust lifts for offices, institutions and campuses — designed for safety, long service life and simple, low-cost maintenance.",
                        points: "Durable construction\nStrong safety systems\nLong-term service plans",
                        image: img("photo-1785005670379-88abacb8a6cf", 1200),
                    },
                ],
                [
                    it("name", "Name"),
                    it("tagline", "Tagline (badge on image)"),
                    it("text", "Description", "textarea"),
                    it("points", "Key points", "textarea", "One point per line."),
                    it("image", "Image", "image"),
                ],
                { itemTitleKey: "name", itemLabel: "Sector", help: SECTOR_HELP }
            ),
        ]),
        section("includes", "Every Project Includes", [
            ...headingFields("projects.includes", "Every Project Includes", "The same careful process, whatever the size of your building."),
            list(
                "projects.includes.items",
                "Promises",
                [
                    { icon: "map", title: "Free Site Survey", text: "We visit, measure and plan before you commit." },
                    { icon: "wrench", title: "Certified Installation", text: "Trained engineers install and test every lift." },
                    { icon: "shield", title: "Safety Tested", text: "Every lift is checked before it is handed over." },
                    { icon: "headset", title: "Lifelong Support", text: "Maintenance and 24/7 emergency service." },
                ],
                [iconField(), it("title", "Title"), it("text", "Text", "textarea")],
                { itemTitleKey: "title", itemLabel: "Promise" }
            ),
        ]),
        ctaSection("projects"),
        seoSection("projects", "Projects & Sectors", "Lifts for residential buildings, offices, hospitals, factories, malls, hotels and government buildings from Hasnain Lift."),
    ],
};
