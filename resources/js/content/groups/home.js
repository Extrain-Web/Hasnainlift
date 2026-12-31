import { select, img, text, textarea, image, video, url, list, it, section, headingFields } from "../helpers";

const FAQ_HELP = "Also appears on the Contact page.";

export default {
    id: "home",
    label: "Home Page",
    description: "Everything on the home page, section by section (top to bottom).",
    sections: [
        section("layout", "Page Layout & Order", [
            list(
                "home.layout.sections",
                "Sections (top to bottom)",
                [
                    { section: "hero", show: "yes", floorName: "Home" },
                    { section: "range", show: "yes", floorName: "Our Catalogue" },
                    { section: "services", show: "yes", floorName: "Our Services" },
                    { section: "projects", show: "yes", floorName: "Our Projects" },
                    { section: "partners", show: "yes", floorName: "Global Partners" },
                    { section: "plan", show: "yes", floorName: "Customize Your Elevator" },
                    { section: "about", show: "no", floorName: "About Us" },
                    { section: "sectors", show: "no", floorName: "Where We Serve" },
                    { section: "strip", show: "no", floorName: "" },
                    { section: "faq", show: "no", floorName: "FAQ" },
                    { section: "reviews", show: "no", floorName: "Reviews" },
                    { section: "offices", show: "no", floorName: "Our Offices" },
                ],
                [
                    it("section", "Section", "select", "Which part of the home page this row controls.", [
                        { value: "hero", label: "Hero (top banner)" },
                        { value: "plan", label: "Customize Your Elevator (enquiry form)" },
                        { value: "about", label: "About Section" },
                        { value: "range", label: "Our Catalogue (products)" },
                        { value: "services", label: "Our Services" },
                        { value: "projects", label: "Our Completed Projects" },
                        { value: "faq", label: "Frequently Asked Questions" },
                        { value: "strip", label: "'Every kind of building' strip" },
                        { value: "sectors", label: "Where We Serve (building cards)" },
                        { value: "partners", label: "Our Global Partners" },
                        { value: "reviews", label: "Customer Reviews" },
                        { value: "offices", label: "Our Offices" },
                    ]),
                    it("show", "Show on website", "toggle"),
                    it("floorName", "Name in the lift button bar", "text", "Shown on hover in the floor bar on the right side. Leave empty to keep this section out of the bar."),
                ],
                {
                    itemTitleKey: "section",
                    itemLabel: "Section",
                    help: "Drag or move rows to change the order of the home page. Turn a row off to hide that section. The lift button bar is built from the visible rows (first = G, then 1, 2, 3 ...).",
                }
            ),
        ]),
        section("hero", "Hero (top banner)", [
            image("home.hero.image", "Background image", "/images/hero/golden-lift.webp?v=3", "Wide photo. The text is on the left, so the lift should be on the right side."),
            image("home.hero.mobileImage", "Background image on phones (optional)", "/images/hero/golden-lift-phone.webp?v=3", "Upright photo. Leave empty to use the image above."),
            select("home.hero.shade", "Photo brightness", [
                { value: "light", label: "Bright (photo clearly visible)" },
                { value: "medium", label: "Medium" },
                { value: "dark", label: "Dark" },
            ], "light", "Choose a darker setting if the text is hard to read on your own photo."),
            select("home.hero.mobileFocus", "Part of the photo shown on phones", [
                { value: "left", label: "Left" }, { value: "center", label: "Middle" }, { value: "right", label: "Right" },
            ], "right", "Only used when there is no separate phone image."),
            text("home.hero.imageAlt", "Image description (for accessibility)", "Open golden lift in a black marble lobby"),
            video("home.hero.video", "Background video (optional)", "", "Upload an .mp4 or paste a YouTube/Vimeo link. Leave empty to use the background image."),
            text("home.hero.badge", "Small badge above the heading", "Premium Elevator Solutions"),
            text("home.hero.line1", "Heading - line 1", "Elevating Buildings,"),
            text("home.hero.line2", "Heading - line 2 (highlighted)", "Moving People Forward."),
            textarea(
                "home.hero.text",
                "Paragraph",
                "Smooth, silent and energy-efficient lifts for homes, offices, hospitals and factories — designed around your building, installed by trained engineers and backed by service you can count on."
            ),
            list(
                "home.hero.buttons",
                "Buttons",
                [
                    { label: "Book a Free Site Survey", link: "/contact", style: "primary" },
                ],
                [
                    it("label", "Label"),
                    it("link", "Link", "url", "A page like /contact or a full https:// address. Leave empty to keep it as a plain button."),
                    it("style", "Look", "select", "Primary = solid teal, Outline = amber outline, Ghost = soft glass.", [
                        { value: "primary", label: "Primary (solid teal)" },
                        { value: "outline", label: "Outline (amber)" },
                        { value: "ghost", label: "Ghost (soft glass)" },
                    ]),
                ],
                { itemTitleKey: "label", itemLabel: "Button" }
            ),
            list(
                "home.hero.stats",
                "Highlights under the buttons",
                [
                    { value: "Free", label: "Site Survey & Quote" },
                    { value: "100%", label: "Custom-Made Cabins" },
                    { value: "24/7", label: "Emergency Support" },
                ],
                [it("value", "Big text"), it("label", "Small label")],
                { itemTitleKey: "label", itemLabel: "Highlight" }
            ),
        ]),
        section("plan", "Customize Your Elevator (enquiry form)", [
            text("home.plan.eyebrow", "Small label", "Get In Touch"),
            text("home.plan.title", "Heading", "Customize Your Elevator"),
            textarea(
                "home.plan.subtitle",
                "Subtitle",
                "Choose the lift and the look you want, leave your details, and our engineers will call you with a clear quotation — completely free."
            ),
            image("home.plan.featuredImage", "Featured image", "/images/products/customize-cabin.webp"),
            text("home.plan.featuredTitle", "Featured title", "Your Cabin, Your Choice"),
            text("home.plan.featuredText", "Featured text", "Walls, ceiling, handrail, floor and door made in the design you pick."),
            text("home.plan.phoneLabel", "Phone card label", "Direct Line", "The phone number comes from Site Settings."),
            text("home.plan.emailLabel", "Email card label", "Email Inquiries", "The email comes from Site Settings."),
            text("home.plan.addressLabel", "Address card label", "Headquarters", "The address comes from Site Settings."),
            text("home.plan.formTitle", "Form title", "Tell Us What You Want"),
            text("home.plan.formSubtitle", "Form subtitle", "Fill in the details below to receive a custom proposal."),
            text("home.plan.typeLabel", "Lift type - label", "Lift Type"),
            list("home.plan.types", "Lift types (drop-down)", ["Passenger Lift", "Capsule Lift", "Hospital Lift", "Cargo Lift", "Home Lift", "Car Parking Lift"].map((name) => ({ name })), [it("name", "Option")], { itemTitleKey: "name", itemLabel: "Option" }),
            text("home.plan.finishLabel", "Cabin design - label", "Cabin Design"),
            list("home.plan.finishes", "Cabin designs (drop-down)", ["Silver", "Gold", "Rose Gold", "Black", "Printed Glass", "Not sure yet"].map((name) => ({ name })), [it("name", "Option")], { itemTitleKey: "name", itemLabel: "Option" }),
            text("home.plan.floorsLabel", "Floors - label", "Number of Floors"),
            text("home.plan.choosePlaceholder", "Drop-down - placeholder", "Please choose"),
            text("home.plan.nameLabel", "Name - label", "Name"),
            text("home.plan.namePlaceholder", "Name - placeholder", "Your Full Name"),
            text("home.plan.phoneFieldLabel", "Phone - label", "Phone"),
            text("home.plan.phonePlaceholder", "Phone - placeholder", "01XXXXXXXXX"),
            text("home.plan.emailFieldLabel", "Email - label", "Email"),
            text("home.plan.emailPlaceholder", "Email - placeholder", "you@company.com"),
            text("home.plan.locationLabel", "Location - label", "Address"),
            text("home.plan.locationPlaceholder", "Location - placeholder", "Demra, Dhaka"),
            text("home.plan.messageLabel", "Message - label", "Message"),
            text("home.plan.messagePlaceholder", "Message - placeholder", "How would you like to customize your lift? Size, capacity, colour, lighting..."),
            text("home.plan.submitLabel", "Submit button label", "Submit Inquiry"),
            text("home.plan.thanks", "Thank-you message", "Thank you! Our team will contact you shortly."),
            text("home.plan.assistantLabel", "Assistant button label", "Ask Our AI Assistant", "Shown under the form. Leave empty to hide it."),
            url("home.plan.assistantLink", "Assistant button link", "", "Where the button goes, for example a chat page or https://wa.me/8801XXXXXXXXX."),
        ]),
        section("about", "About Section (also shown on the About page)", [
            text("home.about.eyebrow", "Small label", "Who We Are"),
            text("home.about.title", "Heading", "About Hasnain Lift"),
            text("home.about.subtitle", "Subtitle", "Engineering Safe, Smart & Seamless Vertical Transit"),
            textarea(
                "home.about.text",
                "Paragraph",
                "Hasnain Lift helps you choose, install and maintain the right lift for your building. We start with a free site survey, design a lift around the way your building is used, and install it with trained engineers. After handover our service team keeps it running safely and smoothly — with maintenance plans and 24/7 emergency support."
            ),
            list(
                "home.about.phases",
                "Process phases",
                [
                    {
                        title: "Design & Planning",
                        badge: "Tailored to Your Building",
                        image: img("photo-1758448511533-e1502259fff6", 1200),
                        text: "Our engineers study your shaft, building height and daily traffic, then design the right capacity, speed and cabin so your lift fits both your building and your budget.",
                    },
                    {
                        title: "Quality Build",
                        badge: "Precision & Strict Checks",
                        image: img("photo-1543593450-4faaab9a0f6e", 1200),
                        text: "Cabins, doors and control panels are prepared with quality components and careful workmanship, with checks at every stage so the finished lift rides smooth and quiet.",
                    },
                    {
                        title: "Safety Testing",
                        badge: "Tested Before Handover",
                        image: img("photo-1621905251918-48416bd8575a", 1200),
                        text: "Every installation is tested for ride quality, door operation and safety systems — overload protection, emergency braking and rescue devices — before it is handed over to you.",
                    },
                ],
                [it("title", "Title"), it("badge", "Image badge"), it("image", "Image", "image"), it("text", "Description", "textarea")],
                { itemLabel: "Phase" }
            ),
            list(
                "home.about.stats",
                "Statistics",
                [
                    { number: "24", suffix: "/7", label: "Emergency Support" },
                    { number: "6", suffix: "+", label: "Lift Types" },
                    { number: "100", suffix: "%", label: "Customisable" },
                ],
                [it("number", "Number", "text", "Digits only, e.g. 24. It counts up on scroll."), it("suffix", "Suffix", "text", "e.g. + or % or /7"), it("label", "Label")],
                { itemTitleKey: "label", itemLabel: "Statistic" }
            ),
            text("home.about.processLabel", "'Explore our process' label", "Explore Our Process"),
            text("home.about.buttonLabel", "Button label", "Explore More"),
            url("home.about.buttonLink", "Button link", "/about"),
        ]),
        section("range", "Our Catalogue (products)", [
            text("home.range.eyebrow", "Small line above the heading", "Cabins and Doors"),
            ...headingFields("home.range", "Our Catalogue", "Every design with its full cabin, inside view and door."),
            text("home.range.cornerLabel", "Name of the whole cabin picture (shown when enlarged)", "Full Cabin"),
            text("home.range.insideLabel", "Name of the inside picture", "Inside View"),
            text("home.range.doorLabel", "Name of the door picture", "Door View"),
            text("home.range.buttonLabel", "Button under the products", "View Full Catalogue"),
        ]),
        section("services", "Our Services", [
            text("home.services.eyebrow", "Small line above the heading", "What We Do"),
            ...headingFields("home.services", "Our Services", "From the first site visit to yearly maintenance, one team looks after your lift."),
        ]),
        section("projects", "Our Projects", [
            text("home.projects.eyebrow", "Small line above the heading", "Our Work"),
            ...headingFields("home.projects", "Our Projects", "Lifts we have installed and handed over."),
            text("home.projects.emptySubtitle", "Text under the heading while no project is added", "The kinds of buildings we supply and install lifts for."),
            text("home.projects.count", "How many projects to show", "6", "A number. The projects come from Projects > Completed Projects. Until one is added there, the building cards (Where We Serve) are shown instead."),
            text("home.projects.buttonLabel", "Button under the projects", "View All Projects"),
        ]),
        section("faq", "Frequently Asked Questions", [
            ...headingFields("home.faq", "Frequently Asked Questions", "Everything you might want to know before you call."),
            list(
                "faq.items",
                "Questions & answers",
                [
                    {
                        question: "Why should I choose Hasnain Lift?",
                        answer: "Hasnain Lift delivers safe, reliable and customised lift solutions. We combine modern technology, quality components and dependable after-sales service — with a free site survey, a clear quotation and support that continues long after handover.",
                        visible: "yes",
                    },
                    {
                        question: "What types of lifts does Hasnain Lift offer?",
                        answer: "We offer passenger, capsule, hospital, cargo, home and car parking lifts — for residential, commercial and industrial buildings.",
                        visible: "yes",
                    },
                    {
                        question: "Can the lift be made to suit my building?",
                        answer: "Yes. Cabin size, finishes, door style, lighting and control panels are tailored to your building. During the free site survey our engineers confirm exactly what fits your shaft, budget and design.",
                        visible: "yes",
                    },
                    {
                        question: "How safe are Hasnain Lift products?",
                        answer: "Safety is built into every lift: overload protection, emergency braking, automatic rescue devices and door safety sensors. Each installation is tested thoroughly before it is handed over to you.",
                        visible: "yes",
                    },
                    {
                        question: "Can I customize my elevator?",
                        answer: "Absolutely. You can choose cabin size, finishes, lighting, door style and control panels to match your building and design preferences.",
                        visible: "yes",
                    },
                    {
                        question: "Do you provide installation and maintenance services?",
                        answer: "Yes. Our certified engineers handle complete installation, and our service teams provide scheduled maintenance and 24/7 emergency support.",
                        visible: "yes",
                    },
                    {
                        question: "Will a new lift save electricity?",
                        answer: "Yes. Modern gearless motors, VVVF drives and LED lighting use noticeably less electricity than older lifts, which lowers your running costs month after month.",
                        visible: "yes",
                    },
                    {
                        question: "How do I choose the right elevator for my building?",
                        answer: "Our team visits your site, studies building height, traffic and usage, and then recommends the right capacity, speed and lift type.",
                        visible: "yes",
                    },
                    {
                        question: "How can I get a quotation?",
                        answer: "Fill in the inquiry form on this page or call our direct line. Our team will contact you with a custom proposal.",
                        visible: "yes",
                    },
                    {
                        question: "Why is regular elevator maintenance important?",
                        answer: "Regular maintenance keeps your lift safe, extends its lifespan, prevents unexpected breakdowns and keeps energy usage low.",
                        visible: "yes",
                    },
                ],
                [it("question", "Question"), it("answer", "Answer", "textarea"), it("visible", "Show on website", "toggle", "Turn off to hide it without deleting.")],
                { itemTitleKey: "question", itemLabel: "Question", help: FAQ_HELP }
            ),
        ]),
        section("strip", "'Every kind of building' scrolling strip", [
            ...headingFields("home.strip", "One Lift Partner, Every Kind of Building", "Homes, offices, hospitals, factories, malls and institutions — we have the right lift for each."),
        ]),
        section("sectors", "Where We Serve (building cards)", [
            ...headingFields("home.sectors", "Lifts for Every Building", "Whatever you are building, we will recommend the lift that fits it perfectly."),
            text("home.sectors.buttonLabel", "Card link label", "See More"),
            text("home.sectors.count", "How many cards to show", "4", "A number. The cards come from Projects > Sectors list (first ones)."),
        ]),
        section("partners", "Our Global Partners", [
            text("home.partners.eyebrow", "Small line above the heading", "Who We Work With"),
            ...headingFields("home.partners", "Our Global Partners", "The international companies we work with."),
            list(
                "home.partners.items",
                "Partners",
                [
                    { name: "OTIS", logo: "/images/partners/otis.webp", link: "", show: "yes" },
                    { name: "SRH Safe Reach", logo: "/images/partners/srh.webp", link: "", show: "yes" },
                    { name: "KONE", logo: "/images/partners/kone.webp", link: "", show: "yes" },
                    { name: "SIGMA", logo: "/images/partners/sigma.webp", link: "", show: "yes" },
                    { name: "FUJI Elevator & Escalator", logo: "/images/partners/fuji.webp", link: "", show: "yes" },
                ],
                [
                    it("name", "Company name"),
                    it("logo", "Logo", "image"),
                    it("link", "Website", "url", "Optional."),
                    it("show", "Show on website", "toggle"),
                ],
                { itemTitleKey: "name", itemLabel: "Partner", help: "The section appears on the website as soon as one partner is added." }
            ),
        ]),
        section("reviews", "Customer Reviews", [
            ...headingFields("home.reviews", "What Our Customers Say", "Ratings and reviews from the people who use our lifts."),
            text("home.reviews.writeLabel", "Button label", "Write a Review", "Approve or hide the reviews themselves in the Reviews menu on the left."),
            text("home.reviews.ratingLabel", "Rating label", "Your rating"),
            text("home.reviews.ratingError", "Message when no star is chosen", "Please choose a star rating."),
            text("home.reviews.nameLabel", "Name label", "Your name"),
            text("home.reviews.companyLabel", "Company label", "Company or building (optional)"),
            text("home.reviews.messageLabel", "Review label", "Your review"),
            text("home.reviews.submitLabel", "Submit button label", "Send Review"),
            text("home.reviews.moreLabel", "'Show more' label", "Show more reviews"),
            text("home.reviews.thanks", "Thank-you message", "Thank you! Your review will appear here once our team has checked it."),
        ]),
        section("offices", "Our Offices", [
            ...headingFields("home.offices", "Our Offices & Service Network", "Find the office nearest to your project — or call us and our team will come to you."),
        ]),
        section("seo", "SEO (browser tab & Google)", [
            text("home.seo.title", "Page title", "", "Leave empty to use the default title from Site Settings."),
            textarea("home.seo.description", "Meta description", "Safe, smart and energy-efficient lifts for residential, commercial and industrial buildings."),
        ]),
    ],
};
