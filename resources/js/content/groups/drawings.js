import { img, text, list, it, itList, section, heroSection, seoSection, ctaSection, headingFields } from "../helpers";

const figure = (title, file) => ({ title, image: `/images/drawings/${file}.svg` });

// Persons | kg | m/s | car | door | shaft | headroom | pit | (machine room | room height) | max travel
const MRL_ROWS = [
    "8 | 630 | 1.0 | 1400 x 1100 | 800 x 2100 | 2000 x 1750 | 4000 | 1600 | 45",
    "8 | 630 | 1.75 | 1400 x 1100 | 800 x 2100 | 2000 x 1750 | 4100 | 1600 | 60",
    "10 | 800 | 1.0 | 1400 x 1350 | 800 x 2100 | 2000 x 1850 | 4000 | 1600 | 45",
    "10 | 800 | 1.75 | 1400 x 1350 | 800 x 2100 | 2000 x 1850 | 4100 | 1600 | 60",
    "10 | 800 | 2.0 | 1400 x 1350 | 800 x 2100 | 2000 x 1850 | 4200 | 1700 | 75",
    "13 | 1000 | 1.0 | 1600 x 1500 | 900 x 2100 | 2400 x 1950 | 4000 | 1600 | 45",
    "13 | 1000 | 1.75 | 1600 x 1500 | 900 x 2100 | 2400 x 1950 | 4100 | 1600 | 60",
    "13 | 1000 | 2.0 | 1600 x 1500 | 900 x 2100 | 2400 x 1950 | 4200 | 1700 | 75",
    "16 | 1250 | 1.0 | 1950 x 1400 | 1100 x 2100 | 2950 x 1850 | 4300 | 1600 | 45",
    "16 | 1250 | 1.75 | 1950 x 1400 | 1100 x 2100 | 2950 x 1850 | 4400 | 1600 | 60",
    "16 | 1250 | 2.0 | 1950 x 1400 | 1100 x 2100 | 2950 x 1850 | 4500 | 1700 | 75",
    "18 | 1350 | 1.0 | 1950 x 1550 | 1100 x 2100 | 2950 x 2000 | 4300 | 1600 | 45",
    "18 | 1350 | 1.75 | 1950 x 1550 | 1100 x 2100 | 2950 x 2000 | 4400 | 1600 | 60",
    "18 | 1350 | 2.0 | 1950 x 1550 | 1100 x 2100 | 2950 x 2000 | 4500 | 1700 | 75",
    "18 to 21 | 1600 | 1.0 | 1950 x 1750 | 1100 x 2100 | 2950 x 2200 | 4500 | 1600 | 45",
    "18 to 21 | 1600 | 1.75 | 1950 x 1750 | 1100 x 2100 | 2950 x 2200 | 4600 | 1600 | 60",
    "18 to 21 | 1600 | 2.0 | 1950 x 1750 | 1100 x 2100 | 2950 x 2200 | 4700 | 1700 | 75",
].join("\n");

const SMR_ROWS = [
    "6 | 450/480 | 1.0 | 1100 x 1000 | 700 x 2100 | 1700 x 1650 | 4500 | 1500 | 1700 x 1650 | 2900 | 45",
    "8 | 630 | 1.0 | 1400 x 1100 | 800 x 2100 | 2000 x 1750 | 4500 | 1500 | 2000 x 1750 | 2900 | 45",
    "8 | 630 | 1.6/1.75 | 1400 x 1100 | 800 x 2100 | 2000 x 1750 | 4600 | 1700 | 2000 x 1750 | 2900 | 95",
    "10 | 800 | 1.0 | 1400 x 1350 | 800 x 2100 | 2000 x 2000 | 4500 | 1500 | 2000 x 2000 | 2900 | 45",
    "10 | 800 | 1.6/1.75 | 1400 x 1350 | 800 x 2100 | 2000 x 2000 | 4600 | 1700 | 2000 x 2000 | 2900 | 95",
    "13 | 1000 | 1.0 | 1600 x 1500 | 900 x 2100 | 2200 x 2150 | 4500 | 1500 | 2200 x 2150 | 2900 | 45",
    "13 | 1000 | 1.6/1.75 | 1600 x 1500 | 900 x 2100 | 2200 x 2150 | 4600 | 1700 | 2200 x 2150 | 2900 | 95",
    "13 | 1000 | 1.0 | 1100 x 2100 | 900 x 2100 | 2100 x 2600 | 4500 | 1500 | 2100 x 2600 | 2900 | 45",
    "13 | 1000 | 1.6/1.75 | 1100 x 2100 | 900 x 2100 | 2100 x 2600 | 4600 | 1700 | 2100 x 2600 | 2900 | 95",
    "15 | 1150 | 1.0 | 1700 x 1500 | 1000 x 2100 | 2300 x 2150 | 4500 | 1500 | 2300 x 2150 | 2900 | 45",
    "15 | 1150 | 1.6/1.75 | 1700 x 1500 | 1000 x 2100 | 2300 x 2150 | 4600 | 1700 | 2300 x 2150 | 2900 | 95",
    "16 | 1250 | 1.0 | 1950 x 1400 | 1100 x 2100 | 2600 x 2050 | 4500 | 1500 | 2600 x 2050 | 2900 | 45",
    "16 | 1250 | 1.6/1.75 | 1950 x 1400 | 1100 x 2100 | 2600 x 2050 | 4600 | 1700 | 2600 x 2050 | 2900 | 95",
    "18 | 1350 | 1.0 | 1950 x 1550 | 1100 x 2100 | 2600 x 2200 | 4500 | 1500 | 2600 x 2200 | 2900 | 45",
    "18 | 1350 | 1.6/1.75 | 1950 x 1550 | 1100 x 2100 | 2600 x 2200 | 4600 | 1700 | 2600 x 2200 | 2900 | 95",
    "21 | 1600 | 1.0 | 1950 x 1750 | 1100 x 2100 | 2600 x 2400 | 4500 | 1500 | 2600 x 2400 | 2900 | 45",
    "21 | 1600 | 1.6/1.75 | 1950 x 1750 | 1100 x 2100 | 2600 x 2400 | 4600 | 1700 | 2600 x 2400 | 2900 | 95",
    "26 | 2000 | 1.0 | 2100 x 1950 | 1200 x 2100 | 2800 x 2600 | 4500 | 1500 | 2800 x 2600 | 2900 | 45",
    "26 | 2000 | 1.6/1.75 | 2100 x 1950 | 1200 x 2100 | 2800 x 2600 | 4600 | 1700 | 2800 x 2600 | 2900 | 95",
].join("\n");

export default {
    id: "drawings",
    label: "Drawings Page",
    description: "Lift construction drawings and size tables for architects and builders.",
    sections: [
        heroSection("drawings", {
            image: img("photo-1503387762-592deb58ef4e", 2000),
            eyebrow: "For Architects & Builders",
            title: "Lift Construction",
            highlight: "Drawings",
            subtitle: "Shaft plans, elevations and size tables to help you plan the space for your lift.",
            crumb: "Drawings",
        }),
        section("list", "Drawings & Size Tables", [
            ...headingFields("drawings.list", "Drawings & Sizes", "Choose the lift type that suits your building."),
            list(
                "drawings.items",
                "Lift types",
                [
                    {
                        title: "Lift Without Machine Room (MRL)",
                        code: "HL-MRL",
                        text: "The machine sits inside the top of the shaft, so no separate room is needed on the roof.",
                        figures: [figure("Shaft plan", "mrl-plan"), figure("Top of shaft plan", "mrl-overhead"), figure("Shaft elevation", "mrl-elevation")],
                        columns: "Persons | Capacity (kg) | Speed (m/s) | Car W x D | Door W x H | Shaft W x D | Headroom | Pit | Max travel (m)",
                        rows: MRL_ROWS,
                        file: "",
                        show: "yes",
                    },
                    {
                        title: "Lift With Small Machine Room",
                        code: "HL-SMR",
                        text: "The machine and controller sit in a small room directly above the shaft, which makes servicing easy.",
                        figures: [figure("Machine room plan", "smr-room"), figure("Shaft plan", "smr-plan"), figure("Shaft elevation", "smr-elevation")],
                        columns: "Persons | Capacity (kg) | Speed (m/s) | Car W x D | Door W x H | Shaft W x D | Headroom | Pit | Machine room W x D | Room height | Max travel (m)",
                        rows: SMR_ROWS,
                        file: "",
                        show: "yes",
                    },
                ],
                [
                    it("title", "Title"),
                    it("code", "Drawing number"),
                    it("text", "Short text", "textarea"),
                    itList("figures", "Drawings", [it("title", "Title"), it("image", "Drawing (picture)", "image")], { itemLabel: "Drawing" }),
                    it("columns", "Table headings", "textarea", "Separate the headings with |"),
                    it("rows", "Table rows", "textarea", "One row per line. Separate the values with | in the same order as the headings."),
                    it("file", "PDF to download (optional)", "file"),
                    it("show", "Show on website", "toggle"),
                ],
                { itemLabel: "Lift type" }
            ),
            text("drawings.list.tableTitle", "Heading above the table", "Size Table"),
            text("drawings.list.note", "Note under the table", "All sizes are in millimetres unless stated. For planning only: please confirm the final sizes with our engineers before construction."),
            text("drawings.list.downloadLabel", "Download button label", "Download PDF"),
            text("drawings.list.openLabel", "Label for opening a drawing", "Open full size"),
        ]),
        ctaSection("drawings", "Need a Drawing for Your Building?", "Send us your floor plan and our engineers will prepare the shaft layout for you."),
        seoSection("drawings", "Lift Drawings", "Lift shaft plans, elevations and size tables for lifts with and without a machine room."),
    ],
};
