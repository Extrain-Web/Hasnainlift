import { showToggle, img, text, textarea, image, list, it, section, heroSection, seoSection, ctaSection, headingFields, iconField } from "../helpers";

export default {
    id: "about",
    label: "About Page",
    description: "The About Us page. The facility/process section is edited under Home Page > About Section.",
    sections: [
        heroSection("about", {
            image: img("photo-1543593450-4faaab9a0f6e", 2000),
            eyebrow: "About Us",
            title: "Safe, Smart Lifts",
            highlight: "Built to Last",
            subtitle:
                "Hasnain Lift designs, installs and maintains lifts that keep homes, workplaces and hospitals moving — with honest advice, careful engineering and service you can count on.",
            crumb: "About Us",
        }),
        section("story", "Our Story", [
            text("about.story.eyebrow", "Small label", "Our Story"),
            text("about.story.title", "Heading (first part)", "Engineering Safe, Smart &"),
            text("about.story.highlight", "Heading (highlighted part)", "Seamless Vertical Transit"),
            textarea(
                "about.story.paragraph1",
                "Paragraph 1",
                "A lift is something you should never have to worry about — quiet, smooth and safe on every single ride. At Hasnain Lift we help builders, developers, hospitals and homeowners choose the right lift for their building, install it with care and keep it running for years."
            ),
            textarea(
                "about.story.paragraph2",
                "Paragraph 2",
                "Every project begins with a free site survey. Our engineers study your building height, daily traffic and budget, then recommend the right capacity, speed and finish — no unnecessary extras and no surprises. After handover our service team stays on call for scheduled maintenance and urgent breakdowns."
            ),
            list(
                "about.story.highlights",
                "Tick-mark highlights",
                [
                    { text: "Free site survey & clear quotation" },
                    { text: "Cabins, doors and finishes made to suit you" },
                    { text: "Certified installation & safety testing" },
                    { text: "Maintenance plans & 24/7 emergency support" },
                ],
                [it("text", "Text")],
                { itemLabel: "Highlight" }
            ),
            image("about.story.image1", "Large image", img("photo-1566096650255-98ba2641071e", 900)),
            text("about.story.image1Alt", "Large image description", "Hasnain Lift building"),
            image("about.story.image2", "Small image", img("photo-1621905251918-48416bd8575a", 900)),
            text("about.story.image2Alt", "Small image description", "Lift installation work"),
            text("about.story.badgeTitle", "Floating badge - title", "Safety First"),
            text("about.story.badgeText", "Floating badge - subtitle", "In every lift we install"),
            list(
                "about.story.stats",
                "Statistics",
                [
                    { number: "24", suffix: "/7", label: "Emergency Support" },
                    { number: "6", suffix: "+", label: "Lift Types to Choose From" },
                    { number: "100", suffix: "%", label: "Customisable Cabins & Finishes" },
                ],
                [it("number", "Number", "text", "Digits only, e.g. 24."), it("suffix", "Suffix", "text", "e.g. + or % or /7"), it("label", "Label")],
                { itemTitleKey: "label", itemLabel: "Statistic" }
            ),
        ]),
        section("values", "Mission, Vision & Values", [
            ...headingFields("about.values", "What Drives Us", "The principles behind every lift we design, build and maintain."),
            list(
                "about.values.items",
                "Cards",
                [
                    {
                        icon: "target",
                        title: "Our Mission",
                        text: "To give every building a lift that is safe, smooth and energy-efficient — with honest advice before you buy and dependable service long after installation.",
                        color: "teal",
                    },
                    {
                        icon: "eye",
                        title: "Our Vision",
                        text: "To become the most trusted name in lifts for the buildings of Bangladesh — known for safety, fair dealing and lifts that last.",
                        color: "amber",
                    },
                    {
                        icon: "heart",
                        title: "Our Values",
                        text: "Safety first, honest service, continuous innovation and long-term partnership with every client and every building we move.",
                        color: "teal",
                    },
                ],
                [iconField(), it("title", "Title"), it("text", "Text", "textarea"), it("color", "Colour", "select", "Accent colour of the card.", [{ value: "teal", label: "Teal" }, { value: "amber", label: "Amber" }])],
                { itemTitleKey: "title", itemLabel: "Card" }
            ),
        ]),
        section("process", "How We Work", [
            showToggle("about.process", "no"),
            ...headingFields("about.process", "How We Work", "A simple, transparent process — from your first call to years of smooth rides."),
            list(
                "about.process.steps",
                "Steps",
                [
                    { label: "Step 01", title: "Free Site Survey", text: "Our engineer visits your site, measures the shaft and understands how your building is used." },
                    { label: "Step 02", title: "Design & Quotation", text: "You receive a clear specification and a transparent quotation — capacity, speed, finishes and price." },
                    { label: "Step 03", title: "Supply & Preparation", text: "Your lift is prepared to your chosen design and delivered to site on the agreed schedule." },
                    { label: "Step 04", title: "Installation & Testing", text: "Trained technicians install the lift and test every safety system before it is put to use." },
                    { label: "Step 05", title: "Handover & Lifetime Care", text: "We hand over, train your staff and stay on call with maintenance plans and 24/7 emergency support." },
                ],
                [it("label", "Small label", "text", "e.g. Step 01"), it("title", "Title"), it("text", "Text", "textarea")],
                { itemTitleKey: "title", itemLabel: "Step" }
            ),
        ]),
        section("facility", "Facility / Process Tour (same section as Home > About Section)", [
            showToggle("about.facility", "no"),
        ]),
        section("why", "Why Choose Us", [
            showToggle("about.why", "no"),
            ...headingFields("about.why", "Why Choose Hasnain Lift", "Six reasons builders, hospitals and families trust us with their lifts."),
            list(
                "about.why.items",
                "Reasons",
                [
                    { icon: "shield", title: "Safety First", text: "Multiple safety systems and thorough testing before every lift is handed over to you." },
                    { icon: "award", title: "Quality Components", text: "Carefully selected motors, controllers and safety parts for a smooth, quiet and dependable ride." },
                    { icon: "building", title: "Made to Measure", text: "Cabin size, finishes, doors and control panels are tailored to your building and your taste." },
                    { icon: "bolt", title: "Energy Efficient", text: "Modern gearless drives and LED lighting keep electricity use and running costs low." },
                    { icon: "wrench", title: "Expert Installation", text: "Certified engineers handle site survey, installation, testing and handover." },
                    { icon: "headset", title: "24/7 Service", text: "Rapid-response support for breakdowns and rescue calls, day and night." },
                ],
                [iconField(), it("title", "Title"), it("text", "Text", "textarea")],
                { itemTitleKey: "title", itemLabel: "Reason" }
            ),
        ]),
        section("team", "Our Team", [
            ...headingFields("about.team", "Meet Our Team", "The people who design, install and look after your lift."),
            list(
                "about.team.items",
                "Team members",
                [],
                [
                    it("name", "Name"),
                    it("role", "Position", "text", "e.g. Managing Director"),
                    it("photo", "Photo", "image", "A portrait photo looks best."),
                    it("text", "Short text", "textarea", "Optional."),
                    it("phone", "Phone", "text", "Optional. Visible to everyone."),
                    it("show", "Show on website", "toggle"),
                ],
                { itemTitleKey: "name", itemLabel: "Member", help: "The section appears on the About page as soon as one member is added." }
            ),
        ]),
        ctaSection("about"),
        seoSection("about", "About Us", "Learn about Hasnain Lift — our story, mission, vision and why builders trust us."),
    ],
};
