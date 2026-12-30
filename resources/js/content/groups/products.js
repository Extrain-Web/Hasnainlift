import { showToggle, img, text, list, it, itList, section, heroSection, seoSection, ctaSection } from "../helpers";

const P_HELP = "Products marked 'Show on Home page' also appear in the Home page 'Our Lift Range' section.";

// specs: "Label: value" lines, shown on the card
const p = (code, name, category, picture, specs, featured = "no", door = "") => ({
    code,
    name,
    category,
    description: "",
    image: picture.startsWith("photo-") ? img(picture, 900) : `/images/products/${picture}.webp`,
    doorImage: door && `/images/products/door-${door}.webp`,
    specs: specs.join("\n"),
    featured,
    visible: "yes",
});

// The cabin designs share the same handrail and floor options
const HANDRAIL = "Handrail: Flat stainless steel (other types available)";
const FLOOR = "Floor: PVC (other designs available)";
// The door of each cabin design: same colour and pattern as the cabin
const DOORS = { "HLC-02": "wave", "HLC-04": "honeycomb", "HLC-07": "chevron", "HLC-09": "brick", "HLC-10": "horizon", "HLC-11": "diamond", "HLC-17": "gold", "HLC-23": "rose-gold", "HLC-24": "black", "HLC-27": "black" };
const cabin = (code, name, category, wall, ceiling, featured) =>
    p(code, name, category, code.toLowerCase(), [`Wall: ${wall}`, `Ceiling: ${ceiling}`, HANDRAIL, FLOOR], featured, DOORS[code] ?? "silver");

const PANEL = "Mirror steel frame, light panel in the middle, downlights on both sides";
const SPOTS = "Mirror steel with five LED spotlights";

export default {
    id: "products",
    label: "Products Page",
    description: "The product catalogue. The product list is also used by the Home page.",
    sections: [
        heroSection("products", {
            image: img("photo-1768346564825-6f90c0b89e2e", 2000),
            eyebrow: "Our Products",
            title: "Premium Lifts for",
            highlight: "Every Building",
            subtitle:
                "From compact home lifts to heavy-duty cargo lifts — every Hasnain Lift is built for a smooth ride, strong safety and years of dependable service.",
            crumb: "Products",
        }),
        section("catalogue", "Product List", [
            text("products.catalogue.allLabel", "'All' tab label", "All"),
            list(
                "products.categories",
                "Categories (filter tabs)",
                [
                    { name: "Silver Cabin" },
                    { name: "Gold & Rose Gold Cabin" },
                    { name: "Black Cabin" },
                    { name: "Printed Glass Cabin" },
                    { name: "Capsule Lift" },
                    { name: "Hospital Lift" },
                    { name: "Cargo Lift" },
                    { name: "Home & Parking Lift" },
                    { name: "Ceiling" },
                    { name: "Handrail" },
                    { name: "Floor" },
                    { name: "Button Panel (COP & LOP)" },
                    { name: "Traction Machine" },
                ],
                [it("name", "Category name", "text", "Must match the 'Category' written on each product.")],
                { itemLabel: "Category" }
            ),
            list(
                "products.items",
                "Products",
                [
                    cabin("HLC-02", "Silver Wave", "Silver Cabin", "Hairline steel sides, mirror steel centre with etched wave lines", PANEL),
                    cabin("HLC-04", "Silver Honeycomb", "Silver Cabin", "Hairline steel sides, mirror steel centre with etched honeycomb", PANEL),
                    cabin("HLC-07", "Silver Chevron", "Silver Cabin", "Hairline steel sides, mirror steel centre with etched chevrons", PANEL),
                    cabin("HLC-09", "Silver Brick", "Silver Cabin", "Hairline steel sides, mirror steel centre with etched brick pattern", SPOTS),
                    cabin("HLC-10", "Silver Horizon", "Silver Cabin", "Hairline steel sides, mirror steel centre with etched horizontal lines", "Mirror steel with nine square light panels"),
                    cabin("HLC-11", "Silver Diamond", "Silver Cabin", "Hairline steel sides, mirror steel centre with etched diamond", SPOTS, "yes"),
                    cabin("HLC-15", "Silver Mirror", "Silver Cabin", "Hairline steel sides, plain mirror steel centre", PANEL),
                    cabin("HLC-16", "Silver Black Line", "Silver Cabin", "Hairline steel with vertical black strips", SPOTS),
                    cabin("HLC-17", "Golden Diamond", "Gold & Rose Gold Cabin", "Gold hairline steel sides, gold mirror centre with etched diamonds", "Gold mirror frame, light panel in the middle, downlights on both sides", "yes"),
                    cabin("HLC-23", "Rose Gold Hairline", "Gold & Rose Gold Cabin", "Rose gold mirror sides, rose gold hairline centre", "Rose gold mirror with five LED spotlights", "yes"),
                    cabin("HLC-24", "Black Hairline", "Black Cabin", "Black hairline stainless steel", "Black mirror with five LED spotlights"),
                    cabin("HLC-27", "Black Walnut", "Black Cabin", "Black hairline steel sides, walnut slat centre", "Black mirror with LED light strips", "yes"),
                    cabin("HLC-25", "Silver Black Marble", "Printed Glass Cabin", "Hairline steel sides, black marble print on tempered glass", PANEL, "yes"),
                    cabin("HLC-26", "Silver Blue Marble", "Printed Glass Cabin", "Hairline steel sides, blue marble print on tempered glass", PANEL, "yes"),
                    p("HLP-01", "Round Capsule Lift", "Capsule Lift", "photo-1565417814737-6b4097de8a3a", ["Car cover: Painted steel in your colour", "Viewing wall: Laminated safety glass", "Ceiling: Round light with downlights", "Handrail: Stainless steel tube", "Floor: PVC"], "yes"),
                    p("HLP-02", "Square Capsule Lift", "Capsule Lift", "photo-1566096650255-98ba2641071e", ["Car cover: Painted steel with decorative lighting", "Viewing wall: Laminated safety glass", "Ceiling: Mirror steel with acrylic light", "Handrail: Stainless steel tube", "Floor: PVC"]),
                    p("HLH-01", "Hospital Lift", "Hospital Lift", "hospital", ["Capacity: 800 to 5000 kg", "Speed: 1.0 to 2.5 m/s", "Motor: Gearless or geared", "Door opening: 800 to 2200 mm"], "yes"),
                    p("HLG-01", "Cargo Lift", "Cargo Lift", "cargo", ["Capacity: 800 to 5000 kg", "Speed: 0.5 to 2.5 m/s", "Motor: Gearless or geared", "Door opening: 800 to 2200 mm"], "yes"),
                    p("HLR-01", "Home Lift", "Home & Parking Lift", "photo-1774801890542-c875dab300ea", ["Capacity: 3 to 6 persons", "Speed: 0.3 to 0.5 m/s", "Floors: 2 to 5", "Door: Automatic or manual"], "yes"),
                    p("HLV-01", "Car Parking Lift", "Home & Parking Lift", "photo-1792010025623-8ea70c1bfaf9", ["Capacity: 2500 to 5000 kg", "Speed: 0.25 to 0.5 m/s", "Floors: Up to 8", "Door: Wide automatic door"]),
                    p("HLCL-001", "Grid Light Ceiling", "Ceiling", "ceiling-01", ["Design: Six light panels with side downlights", "Frame: Mirror stainless steel"]),
                    p("HLCL-002", "Diamond Light Ceiling", "Ceiling", "ceiling-02", ["Design: Diamond frame light panel with side downlights", "Frame: Mirror stainless steel"]),
                    p("HLCL-003", "Square Light Ceiling", "Ceiling", "ceiling-03", ["Design: Nine separate square light panels", "Frame: Mirror stainless steel"]),
                    p("HLCL-004", "Spotlight Ceiling", "Ceiling", "ceiling-04", ["Design: Five LED spotlights in mirror steel", "Frame: Mirror stainless steel"]),
                    p("HLCL-005", "Strip Light Ceiling", "Ceiling", "ceiling-05", ["Design: Long LED light strips", "Frame: Mirror stainless steel"]),
                    p("HLHR-01", "Round Handrail", "Handrail", "handrail-01", ["Shape: Round tube", "Material: Stainless steel"]),
                    p("HLHR-02", "Flat Handrail", "Handrail", "handrail-02", ["Shape: Flat bar", "Material: Stainless steel"]),
                    p("HLF-01", "Marble Diamond Floor", "Floor", "floor-01", ["Design: Diamond centre with light border", "Material: PVC"]),
                    p("HLF-02", "Travertine Floor", "Floor", "floor-02", ["Design: Light centre with dark border", "Material: PVC"]),
                    p("HLF-03", "Chequer Marble Floor", "Floor", "floor-03", ["Design: Light and dark squares", "Material: PVC"]),
                    p("HLF-04", "Dark Marble Floor", "Floor", "floor-04", ["Design: Dark marble with light diamond line", "Material: PVC"]),
                    p("HCOP-01", "Cabin Button Panel 1", "Button Panel (COP & LOP)", "cop-01", ["Type: Inside the cabin (COP)", "Finish: Steel face, red display"]),
                    p("HCOP-02", "Cabin Button Panel 2", "Button Panel (COP & LOP)", "cop-02", ["Type: Inside the cabin (COP)", "Finish: Steel face, blue display"]),
                    p("HCOP-03", "Cabin Button Panel 3", "Button Panel (COP & LOP)", "cop-03", ["Type: Inside the cabin (COP)", "Finish: Black face, white display"]),
                    p("HLOP-01", "Landing Button Panel 1", "Button Panel (COP & LOP)", "lop-01", ["Type: On each floor (LOP)", "Finish: Steel face, red display"]),
                    p("HLOP-02", "Landing Button Panel 2", "Button Panel (COP & LOP)", "lop-02", ["Type: On each floor (LOP)", "Finish: Steel and black face, blue display"]),
                    p("HLOP-03", "Landing Button Panel 3", "Button Panel (COP & LOP)", "lop-03", ["Type: On each floor (LOP)", "Finish: Black face, white display"]),
                    p("HLM-01", "Gearless Traction Machine", "Traction Machine", "machine", ["Type: Gearless, permanent magnet", "Use: Lifts with or without a machine room", "Benefit: Quiet running and low power use"]),
                ],
                [
                    it("code", "Model number", "text", "For example HLC-02."),
                    it("name", "Name"),
                    it("category", "Category", "text", "Write it exactly as in the category list above."),
                    it("image", "Picture", "image"),
                    it("doorImage", "Door picture (optional)", "image", "Small picture in the corner of the main one; it opens large when tapped."),
                    it("description", "Short description (optional)", "textarea"),
                    it("specs", "Information on the card", "textarea", "One per line, like this: Capacity: 800 to 5000 kg"),
                    it("featured", "Show on Home page", "toggle", "Adds it to the 'Our Lift Range' section."),
                    it("visible", "Show on website", "toggle", "Turn off to hide it without deleting."),
                    it("details", "Full description (only for the details page)", "textarea", "Each new line becomes a new paragraph."),
                    it("features", "Key features (only for the details page)", "textarea", "One point per line."),
                    itList("gallery", "More pictures (only for the details page)", [it("image", "Picture", "image")], { itemLabel: "Picture" }),
                ],
                { itemTitleKey: "name", itemLabel: "Product", help: P_HELP }
            ),
            text("products.catalogue.doorLabel", "Small door picture - label", "Door"),
            text("products.catalogue.cabinLabel", "Small cabin picture - label", "Cabin"),
            text("products.catalogue.detailsLabel", "'Details' button label", "Details"),
            text("products.catalogue.inquireLabel", "'Inquire' button label", "Inquire"),
            text("products.catalogue.emptyText", "Text when a category has no products", "No products in this category yet."),
        ]),
        section("detail", "Product Details Page (turned off)", [
            showToggle("products.detail", "no"),
            text("products.detail.overview", "Heading: description", "Overview"),
            text("products.detail.features", "Heading: features", "Key Features"),
            text("products.detail.specs", "Heading: specifications", "Specifications"),
            text("products.detail.note", "Note under the specifications", "Typical values. The final specification depends on your building."),
            text("products.detail.related", "Heading: other products", "You May Also Like"),
            list(
                "products.detail.points",
                "Features used when a product has none of its own",
                [
                    { text: "Customised cabin size, finish and lighting" },
                    { text: "Multiple safety systems as standard" },
                    { text: "Installation, testing and after-sales service" },
                ],
                [it("text", "Text")],
                { itemLabel: "Point" }
            ),
            text("products.detail.buttonLabel", "Button label", "Make an Inquiry"),
        ]),
        ctaSection("products"),
        seoSection("products", "Products", "Lift cabin designs, capsule, hospital, cargo and home lifts, ceilings, floors, handrails, button panels and machines from Hasnain Lift."),
    ],
};
