import { list, it, itList, section } from "../helpers";

const BLOCK_TYPES = [
    { value: "heading-text", label: "Heading + text" },
    { value: "image-text", label: "Image + text (side by side)" },
    { value: "image", label: "Big image" },
    { value: "video", label: "Video" },
    { value: "cards", label: "Cards grid" },
    { value: "button-banner", label: "Banner with button" },
];

export default {
    id: "pages",
    label: "Custom Pages",
    description: "Create extra pages (e.g. Careers, Our Team, Certificates).",
    sections: [
        section("custom", "Your Pages", [
            list(
                "pages.custom",
                "Pages",
                [],
                [
                    it("title", "Page title"),
                    it("slug", "Web address (slug)", "text", "Lowercase letters, numbers and dashes, e.g. careers. The page opens at /careers. Must not clash with built-in pages (about, products, services, projects, media, contact, admin)."),
                    it("show", "Publish this page", "toggle"),
                    it("inMenu", "Show in header menu and footer", "toggle", "Default is No. Yes adds the page to the header menu and footer links automatically."),
                    it("eyebrow", "Small label above the title"),
                    it("subtitle", "Subtitle", "textarea"),
                    it("heroImage", "Banner image", "image"),
                    it("seoTitle", "SEO title", "text", "Shown in the browser tab. Leave empty to use the page title."),
                    it("seoDescription", "SEO description", "textarea", "Short summary shown in Google results."),
                    itList(
                        "blocks",
                        "Content blocks",
                        [
                            it("type", "Block type", "select", "Decides which of the fields below are used.", BLOCK_TYPES),
                            it("show", "Show this block", "toggle"),
                            it("heading", "Heading"),
                            it("body", "Text", "textarea", "A blank line starts a new paragraph."),
                            it("image", "Image", "image"),
                            it("imagePosition", "Image position", "select", "For 'Image + text' blocks.", [
                                { value: "left", label: "Left" },
                                { value: "right", label: "Right" },
                            ]),
                            it("video", "Video", "video", "Upload an .mp4 or paste a YouTube/Vimeo link."),
                            it("buttonLabel", "Button label"),
                            it("buttonLink", "Button link", "url", "A page like /contact or a full https:// address."),
                            itList(
                                "cards",
                                "Cards",
                                [it("title", "Title"), it("text", "Text", "textarea"), it("image", "Image", "image"), it("link", "Link", "url", "Optional.")],
                                { itemTitleKey: "title", itemLabel: "Card" }
                            ),
                        ],
                        { itemTitleKey: "heading", itemLabel: "Block" }
                    ),
                ],
                { itemTitleKey: "title", itemLabel: "Page", help: "Each page has a banner followed by the content blocks you add, in order." }
            ),
        ]),
    ],
};

