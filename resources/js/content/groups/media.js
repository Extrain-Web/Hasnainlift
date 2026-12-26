import { toggle, img, text, list, it, section, heroSection, seoSection, ctaSection } from "../helpers";

export default {
    id: "media",
    label: "Media Page",
    description: "Photo gallery, videos, catalogues and news.",
    sections: [
        heroSection("media", {
            image: img("photo-1566096650255-98ba2641071e", 2000),
            eyebrow: "Media & Resources",
            title: "See Our Work,",
            highlight: "Get Our Catalogue",
            subtitle: "Photos, videos, product catalogues and helpful lift-care tips — everything you need before you choose your lift.",
            crumb: "Media",
        }),
        section("tabs", "Tab Labels & Texts", [
            text("media.tabs.photo", "Photo tab", "Photo Gallery"),
            text("media.tabs.video", "Video tab", "Video Gallery"),
            text("media.tabs.catalogue", "Catalogue tab", "Catalogues"),
            text("media.tabs.news", "News tab", "News & Blog"),
            text("media.tabs.emptyText", "Text when a tab is empty", "Nothing here yet — please check back soon."),
            text("media.tabs.viewLabel", "Photo 'View' button", "View"),
            text("media.tabs.downloadLabel", "Catalogue 'Download' button", "Download"),
            text("media.tabs.readMoreLabel", "News 'Read more' link", "Read more"),
        ]),
        section("photos", "Photo Gallery", [
            list(
                "media.photos.items",
                "Photos",
                [
                    { title: "Capsule Lift", image: img("photo-1565417814737-6b4097de8a3a", 800), date: "2026-12-18" },
                    { title: "Passenger Lift", image: img("photo-1592256410394-51c948ec13d5", 800), date: "2026-12-14" },
                    { title: "Hospital Lift", image: img("photo-1585293878107-569e3ebdab53", 800), date: "2026-12-12" },
                    { title: "Cargo Lift", image: img("photo-1554283329-071a1ca2caef", 800), date: "2026-12-08" },
                ],
                [it("title", "Title"), it("image", "Photo", "image"), it("date", "Date", "text", "e.g. 2026-12-18")],
                { itemLabel: "Photo" }
            ),
        ]),
        section("videos", "Video Gallery (warehouse, factory, installations)", [
            list(
                "media.videos.items",
                "Videos",
                [],
                [
                    it("title", "Title"),
                    it("url", "Video", "video", "Upload an .mp4 file or paste a YouTube/Vimeo link. Use YouTube for long videos."),
                    it("thumbnail", "Thumbnail image", "image"),
                    it("date", "Date", "text", "e.g. 2026-12-18"),
                ],
                { itemLabel: "Video" }
            ),
        ]),
        section("catalogues", "Catalogues & Brochures", [
            toggle("media.catalogues.logo", "Show the company logo on every catalogue", "yes", "The logo is uploaded in Site Settings > Company Details."),
            list(
                "media.catalogues.items",
                "Catalogues",
                [{ title: "Hasnain Lift Product Catalogue", image: img("photo-1677761283184-fceb87ad2a66", 800), file: "", date: "2026-12-02" }],
                [
                    it("title", "Title"),
                    it("image", "Cover image", "image"),
                    it("file", "PDF file", "file", "Upload a PDF or paste its link. The Download button is hidden while empty."),
                    it("date", "Date", "text", "e.g. 2026-12-18"),
                ],
                { itemLabel: "Catalogue" }
            ),
        ]),
        section("news", "News & Blog", [
            list(
                "media.news.items",
                "Articles",
                [
                    {
                        title: "Why Regular Lift Maintenance Matters",
                        date: "2026-12-02",
                        image: img("photo-1774801890542-c875dab300ea", 800),
                        summary: "Regular maintenance keeps your lift safe, extends its lifespan and prevents unexpected breakdowns.",
                        link: "",
                    },
                ],
                [
                    it("title", "Title"),
                    it("date", "Date", "text", "e.g. 2026-12-18"),
                    it("image", "Image", "image"),
                    it("summary", "Short summary", "textarea"),
                    it("link", "Link to full article", "url", "Optional. The 'Read more' link is hidden while empty."),
                ],
                { itemLabel: "Article" }
            ),
        ]),
        ctaSection("media"),
        seoSection("media", "Media", "Photo gallery, videos, catalogues and news from Hasnain Lift."),
    ],
};
