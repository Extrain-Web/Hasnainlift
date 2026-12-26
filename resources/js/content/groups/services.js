import { img, text, list, it, itList, section, heroSection, seoSection, ctaSection, headingFields, iconField } from "../helpers";

const service = (icon, title, short, photo, gallery, details, features) => ({
    icon,
    title,
    text: short,
    image: img(photo, 1200),
    details: details.join("\n"),
    features: features.join("\n"),
    gallery: gallery.map((id) => ({ image: img(id, 1200) })),
    visible: "yes",
});

export default {
    id: "services",
    label: "Services Page",
    description: "Installation, maintenance and support services.",
    sections: [
        heroSection("services", {
            image: img("photo-1596711684682-2f3ea5d2d739", 2000),
            eyebrow: "Services & Support",
            title: "Installation to Maintenance —",
            highlight: "We Have You Covered",
            subtitle:
                "One team looks after your lift from the first site survey to years of smooth, safe rides — with emergency support whenever you need it.",
            crumb: "Services",
        }),
        section("offer", "What We Offer", [
            ...headingFields("services.offer", "What We Offer", "Everything your building needs to keep moving."),
            list(
                "services.offer.items",
                "Services",
                [
                    service("building", "New Installation", "Complete supply, installation and commissioning of passenger, hospital, cargo and home lifts.", "photo-1596711684682-2f3ea5d2d739", ["photo-1543593450-4faaab9a0f6e", "photo-1566096650255-98ba2641071e"], [
                        "We take care of the full job: measuring the shaft, supplying the lift, fitting the rails, cabin and doors, and testing everything before the first ride.",
                        "Our engineers work alongside your civil contractor, so the shaft, pit and machine space are ready when the lift arrives.",
                    ], [
                        "Shaft measurement and layout drawing",
                        "Supply of the complete lift",
                        "Mechanical and electrical installation",
                        "Load, speed and safety testing",
                        "User training at handover",
                        "After-sales support",
                    ]),
                    service("wrench", "Maintenance (AMC)", "Scheduled preventive maintenance contracts that keep your lifts safe, smooth and reliable.", "photo-1621905251918-48416bd8575a", ["photo-1621905252507-b35492cc74b4", "photo-1530124566582-a618bc2615dc"], [
                        "A lift that is checked regularly breaks down less often and lasts longer. With an annual maintenance contract our technicians visit on a fixed schedule and keep a written record of every visit.",
                        "You get early warning of parts that are wearing out, so repairs can be planned instead of becoming emergencies.",
                    ], [
                        "Scheduled service visits",
                        "Cleaning, lubrication and adjustment",
                        "Door, brake and safety gear checks",
                        "Written service report",
                        "Priority breakdown support",
                        "Advice on worn parts",
                    ]),
                    service("bolt", "Modernization", "Upgrade old control panels, doors and drives for better comfort, safety and energy use.", "photo-1677761283184-fceb87ad2a66", ["photo-1719463814218-52e17f720e8a", "photo-1777621250551-2c64063fe4bb"], [
                        "An older lift does not always need to be replaced. Often a new control panel, drive or door system is enough to make it smooth, quiet and safe again.",
                        "We inspect the existing lift first and tell you honestly which parts can stay and which should change.",
                    ], [
                        "Inspection of the existing lift",
                        "New control panel and drive",
                        "Door operator upgrade",
                        "New buttons and floor display",
                        "Energy-saving lighting",
                        "Work planned to reduce downtime",
                    ]),
                    service("box", "Spare Parts", "Genuine replacement parts and quick delivery for breakdowns and repairs.", "photo-1581092918056-0c4c3acd3789", ["photo-1530124566582-a618bc2615dc"], [
                        "We supply and fit the parts a lift needs most: control boards, door parts, buttons, sensors, ropes and brakes.",
                        "Send us a photo or the model number of the part and our team will find the right match for your lift.",
                    ], [
                        "Control boards and drives",
                        "Door operators and sensors",
                        "Buttons and floor displays",
                        "Ropes, rollers and guide shoes",
                        "Fitting by trained technicians",
                        "Help finding the right part",
                    ]),
                    service("headset", "24/7 Emergency Support", "Round-the-clock hotline and rapid-response technicians for urgent breakdowns.", "photo-1621905252507-b35492cc74b4", ["photo-1719463814218-52e17f720e8a"], [
                        "If your lift stops or someone is stuck inside, call our hotline at any hour. We guide the people on site by phone while a technician is on the way.",
                        "After the repair we explain what went wrong and how to stop it from happening again.",
                    ], [
                        "Hotline open day and night",
                        "Help for trapped passengers",
                        "Fault finding on site",
                        "Temporary or permanent repair",
                        "Safety check before restart",
                        "Report after the repair",
                    ]),
                    service("shield", "Safety Inspection", "Detailed safety checks and test reports so your lifts always meet the standard.", "photo-1543593450-4faaab9a0f6e", ["photo-1596711684682-2f3ea5d2d739", "photo-1621905251918-48416bd8575a"], [
                        "Our engineers check the whole lift from the machine to the pit, including the parts passengers never see.",
                        "You receive a clear written report with photos, listing what is fine, what needs attention and what is urgent.",
                    ], [
                        "Brake and safety gear test",
                        "Overspeed governor check",
                        "Door lock and sensor test",
                        "Emergency light and alarm check",
                        "Rope and pulley condition",
                        "Written report with photos",
                    ]),
                    service("target", "Design & Consultation", "Planning help for architects, builders and owners before construction begins.", "photo-1503387762-592deb58ef4e", ["photo-1581092580497-e0d23cbdf1dc", "photo-1581092160562-40aa08e78837"], [
                        "The best time to talk about the lift is before the shaft is built. We help you choose the right number of lifts, cabin size and speed for your building.",
                        "You get shaft drawings and power requirements that your architect and contractor can use directly.",
                    ], [
                        "Traffic and capacity planning",
                        "Shaft, pit and headroom drawings",
                        "Power and machine space advice",
                        "Cabin and door size selection",
                        "Budget estimate",
                        "Coordination with your contractor",
                    ]),
                    service("award", "Cabin Renovation", "A fresh new look for your lift: walls, ceiling, lighting, flooring and handrails.", "photo-1772721559246-286e6d986d73", ["photo-1677761283184-fceb87ad2a66"], [
                        "The cabin is the part everyone sees. A new interior can make an old lift feel brand new without changing the machine.",
                        "Choose from steel, mirror, wood-look or decorative finishes to match the style of your building.",
                    ], [
                        "Decorative wall panels",
                        "LED ceiling and lighting",
                        "New flooring",
                        "Mirrors and handrails",
                        "New button panel",
                        "Matching landing doors",
                    ]),
                    service("gear", "Glass & Capsule Shaft Work", "Steel structures and glass shafts for panoramic lifts, indoors or outdoors.", "photo-1566096650255-98ba2641071e", ["photo-1565417814737-6b4097de8a3a", "photo-1596711684682-2f3ea5d2d739"], [
                        "When a building has no shaft, or you want the lift to be a feature, we can build a steel and glass structure around it.",
                        "This suits shopping malls, hotels, duplex homes and existing buildings that were built without a lift.",
                    ], [
                        "Steel structure design",
                        "Safety glass panels",
                        "Indoor and outdoor options",
                        "Suitable for existing buildings",
                        "Weather protection",
                        "Lighting for the shaft",
                    ]),
                    service("clock", "Regular Lift Servicing", "Routine servicing that keeps your lift safe, reliable and smooth, for any brand of lift.", "photo-1530124566582-a618bc2615dc", ["photo-1621905251918-48416bd8575a"], [
                        "Our technicians clean, adjust and test the machine, doors, cabin and pit, then tell you what was done.",
                        "You can book a single visit or a regular monthly schedule.",
                    ], [
                        "Machine and brake check",
                        "Door and lock adjustment",
                        "Cabin, light and button check",
                        "Pit and rope inspection",
                        "Test run after servicing",
                        "Service note for your records",
                    ]),
                    service("users", "Customised Lift Solutions", "A lift planned around your building, your users and your budget.", "photo-1581092580497-e0d23cbdf1dc", ["photo-1503387762-592deb58ef4e"], [
                        "Every building is different. We match the capacity, speed, cabin design and door type to the way your building is used.",
                        "Choose the walls, ceiling, handrail, floor and button panel from our product range.",
                    ], [
                        "Capacity and speed selection",
                        "Cabin design of your choice",
                        "Ceiling, floor and handrail options",
                        "Button panel options",
                        "With or without machine room",
                        "Solutions for existing buildings",
                    ]),
                    service("heart", "After-Sales Support", "We stay with you after handover, from the first ride to years of daily use.", "photo-1454165804606-c3d57bc86b40", ["photo-1621905252507-b35492cc74b4"], [
                        "After installation you have one team to call for questions, adjustments, parts and servicing.",
                        "We keep the records of your lift, so our technicians know its history before they arrive.",
                    ], [
                        "User training",
                        "One contact for all support",
                        "Service history kept on file",
                        "Spare parts help",
                        "Upgrade advice",
                        "Emergency hotline",
                    ]),
                ],
                [
                    iconField(),
                    it("title", "Title", "text", "The page address is made from this title."),
                    it("text", "Short text (card)", "textarea"),
                    it("image", "Main picture", "image"),
                    it("details", "Full description (details page)", "textarea", "Each new line becomes a new paragraph."),
                    it("features", "What is included (details page)", "textarea", "One point per line."),
                    itList("gallery", "More pictures (details page)", [it("image", "Picture", "image")], { itemLabel: "Picture" }),
                    it("visible", "Show on website", "toggle", "Turn off to hide it without deleting."),
                ],
                { itemTitleKey: "title", itemLabel: "Service" }
            ),
            text("services.offer.detailsLabel", "'View details' label", "View Details"),
        ]),
        section("detail", "Service Details Page (labels)", [
            text("services.detail.overview", "Heading: description", "About This Service"),
            text("services.detail.features", "Heading: points", "What Is Included"),
            text("services.detail.related", "Heading: other services", "Other Services"),
            text("services.detail.buttonLabel", "Button label", "Request This Service"),
        ]),
        section("how", "How It Works", [
            ...headingFields("services.how", "How It Works", "A simple four-step process."),
            list(
                "services.how.steps",
                "Steps",
                [
                    { title: "Site Survey", text: "Our engineers visit and measure your building and needs." },
                    { title: "Design & Proposal", text: "You get a clear layout, specification and quotation." },
                    { title: "Installation", text: "Skilled technicians install and test every safety system." },
                    { title: "Handover & Support", text: "We hand over, train your staff and stay on call." },
                ],
                [it("title", "Title"), it("text", "Text", "textarea")],
                { itemLabel: "Step" }
            ),
        ]),
        section("areas", "Service Areas", [
            ...headingFields("services.areas", "Service Areas", "Our teams cover these areas for site visits, installation and servicing."),
            list(
                "services.areas.items",
                "Zones",
                [
                    { title: "Dhaka North", text: "Mirpur, Uttara, Gulshan, Banani, Badda, Mohakhali, Tejgaon" },
                    { title: "Dhaka South", text: "Dhanmondi, Motijheel, Paltan, Rampura, Khilgaon, Jatrabari, Old Dhaka" },
                    { title: "Around Dhaka", text: "Gazipur, Tongi, Savar, Narayanganj, Munshiganj, Narsingdi" },
                    { title: "Chattogram", text: "Chattogram city, Cumilla, Feni, Noakhali, Cox's Bazar" },
                    { title: "Sylhet & Mymensingh", text: "Sylhet, Habiganj, Moulvibazar, Mymensingh, Jamalpur" },
                    { title: "Rajshahi & Rangpur", text: "Rajshahi, Bogura, Pabna, Rangpur, Dinajpur" },
                    { title: "Khulna", text: "Khulna, Jashore, Kushtia, Satkhira" },
                    { title: "Barishal", text: "Barishal, Patuakhali, Bhola, Pirojpur" },
                ],
                [it("title", "Zone"), it("text", "Areas", "textarea")],
                { itemLabel: "Zone" }
            ),
        ]),
        ctaSection("services", "Need Service or a Quotation?", "Call our team or send an inquiry — we respond fast."),
        seoSection("services", "Services", "Lift installation, maintenance, modernization, spare parts and 24/7 emergency support from Hasnain Lift."),
    ],
};
