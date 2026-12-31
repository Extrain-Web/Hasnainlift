import { text, textarea, url, list, it, toggle, section, image } from "../helpers";


export default {
    id: "global",
    label: "Site Settings",
    description: "Company details, header, footer and banners used across the whole website.",
    sections: [
        section("company", "Company Details", [
            text("global.company.name", "Company name", "Hasnain Lift", "Used in the header, footer, browser tab and form messages."),
            image("global.company.logo", "Company logo (small, for the header)", "/images/brand/logo-mark.svg", "The emblem without text. A PNG or SVG with a transparent background looks best."),
            image("global.company.logoFull", "Full logo (footer and catalogues)", "/images/brand/logo.svg?v=2", "The complete logo with name and slogan. Leave empty to use the small logo there too."),
            toggle("global.company.logoWithName", "Show the company name next to the logo", "yes", "Turn off when the logo image already contains the name."),
            text("global.company.tagline", "Brand tagline", "", "Shown in the footer under the logo. The full logo already contains the slogan, so this can stay empty."),
            text("global.company.logoSubtitle", "Small subtitle under the logo (header)", "Choose Right Future Bright"),
            text("global.company.fallbackTitle", "Default browser-tab title", "Premium Elevator Solutions in Bangladesh", "Used on the Home page when its SEO title is empty."),
        ]),
        section("contact", "Contact Details", [
            text("global.contact.phone", "Phone (as displayed)", "01851-988101"),
            text("global.contact.phoneLink", "Phone link", "tel:+8801851988101", "Format: tel:+8801XXXXXXXXX (no spaces)."),
            text("global.contact.whatsapp", "WhatsApp number for enquiries", "01851988101", "For example 01XXXXXXXXX. Every Inquire button opens WhatsApp with this number. While it is empty the buttons open the contact form."),
            text("global.contact.whatsappMessage", "WhatsApp message (already written for the visitor)", "Hello Hasnain Lift, I want to know about: {product}", "{product} is replaced by the lift name and code."),
            text("global.contact.emergencyPhone", "Emergency phone (as displayed)", "01851-988101"),
            text("global.contact.emergencyLink", "Emergency phone link", "tel:+8801851988101"),
            text("global.contact.email", "Email", "hasnainlift.bd@gmail.com"),
            text("global.contact.address", "Head office address", "Eastern Housing, Demra, Dhaka"),
            text("global.contact.mapQuery", "Map search query", "Eastern Housing, Demra, Dhaka", "Address Google Maps should search for (head office map)."),
        ]),
        section("social", "Social Media", [
            list(
                "global.social.items",
                "Social links",
                [
                    { name: "Facebook", icon: "facebook", url: "https://www.facebook.com/share/1PXDcmPkeQ/", show: "yes" },
                    { name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/md-hassan-8178b944b", show: "yes" },
                    { name: "YouTube", icon: "youtube", url: "#", show: "yes" },
                    { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/hasnainlift", show: "yes" },
                    { name: "WhatsApp", icon: "whatsapp", url: "https://wa.me/8801851988101", show: "yes" },
                    { name: "TikTok", icon: "tiktok", url: "", show: "yes" },
                    { name: "X (Twitter)", icon: "twitterx", url: "", show: "yes" },
                    { name: "Telegram", icon: "telegram", url: "", show: "yes" },
                    { name: "Pinterest", icon: "pinterest", url: "", show: "yes" },
                ],
                [
                    it("name", "Name"),
                    it("icon", "Icon", "select", "Which social icon to show.", [
                        { value: "facebook", label: "Facebook" },
                        { value: "youtube", label: "YouTube" },
                        { value: "linkedin", label: "LinkedIn" },
                        { value: "whatsapp", label: "WhatsApp" },
                        { value: "instagram", label: "Instagram" },
                        { value: "tiktok", label: "TikTok" },
                        { value: "twitterx", label: "X (Twitter)" },
                        { value: "telegram", label: "Telegram" },
                        { value: "pinterest", label: "Pinterest" },
                    ]),
                    it("url", "Page address", "url", "Full https:// address of the page or channel. For WhatsApp: https://wa.me/8801XXXXXXXXX. The icon stays hidden while this is empty."),
                    it("show", "Show on website", "toggle"),
                ],
                { itemTitleKey: "name", itemLabel: "Social link", help: "Shown in the footer and on the Contact page. Add, remove or hide any link." }
            ),
        ]),
        section("ad", "Advertisement (pop-up)", [
            toggle("global.ad.show", "Show the advertisement", "no", "It appears once per visit, and only when an image is uploaded."),
            image("global.ad.image", "Advertisement image", "", "Upload a new image any time to replace the old one."),
            url("global.ad.link", "Link when clicked", "", "Optional. A page like /products, a full https:// address or tel:+880..."),
            text("global.ad.title", "Short description", "", "Read aloud to visitors who cannot see the image."),
        ]),
        section("nav", "Main Menu (header)", [
            list(
                "global.nav.items",
                "Menu items",
                [
                    { label: "Home", link: "/", show: "yes" },
                    { label: "About Us", link: "/about", show: "yes" },
                    { label: "Products", link: "/products", show: "yes" },
                    { label: "Services", link: "/services", show: "yes" },
                    { label: "Drawings", link: "/drawings", show: "yes" },
                    { label: "Projects", link: "/projects", show: "yes" },
                    { label: "Media", link: "/media", show: "yes" },
                    { label: "Contact", link: "/contact", show: "yes" },
                ],
                [
                    it("label", "Label"),
                    it("link", "Link", "url", "A page like /about, or a full https:// address for another website."),
                    it("show", "Show in menu", "toggle"),
                ],
                {
                    itemTitleKey: "label",
                    itemLabel: "Menu item",
                    help: "The menu in the header (desktop and mobile). Pages created under Custom Pages with 'Show in menu' are added automatically after these.",
                }
            ),
        ]),
        section("header", "Header Button", [
            toggle("global.header.ctaShow", "Show the button", "yes"),
            text("global.header.ctaLabel", "Button label", "Get a Quote"),
            text("global.header.ctaLink", "Button link", "tel:+8801851988101", "A phone link (tel:...) or a page like /contact."),
        ]),
        section("footer", "Footer", [
            textarea("global.footer.description", "Description line", "Safe, smart lifts for homes, workplaces and hospitals across Bangladesh."),
            text("global.footer.navTitle", "Navigation column title", "Navigation"),
            list(
                "global.footer.links",
                "Footer links",
                [
                    { name: "Contact", link: "/contact" },
                    { name: "About Us", link: "/about" },
                    { name: "Collections", link: "/products" },
                    { name: "Services", link: "/services" },
                    { name: "Lift Drawings", link: "/drawings" },
                    { name: "Projects", link: "/projects" },
                    { name: "Media", link: "/media" },
                ],
                [it("name", "Label"), it("link", "Link", "url", "Page like /about or a full https:// address.")],
                { itemTitleKey: "name", itemLabel: "Link" }
            ),
            text("global.footer.connectTitle", "Contact column title", "Connect"),
            text("global.footer.socialTitle", "Social column title", "Follow Us"),
            text("global.footer.copyright", "Copyright text", "All rights reserved.", "The year and company name are added automatically."),
            text("global.footer.developedBy", "'Developed by' text", "Developed by"),
            text("global.footer.developerName", "Developer name", "Extrain Web"),
            url("global.footer.developerLink", "Developer link", "https://www.facebook.com/extrainweb", "Optional. Leave empty for plain text."),
            text("global.footer.topLabel", "Back-to-top label", "Top"),
        ]),
        section("cta", "Default Call-to-Action Banner", [
            text("global.cta.title", "Title", "Ready to Elevate Your Building?", "Shown at the bottom of inner pages unless a page sets its own."),
            textarea("global.cta.text", "Text", "Talk to our engineers today and get a free site survey with a custom proposal for your project."),
            text("global.cta.primaryLabel", "Main button label", "Book a Free Site Survey"),
            url("global.cta.primaryLink", "Main button link", "/contact"),
        ]),
        section("notfound", "404 Page", [
            text("global.notfound.title", "Title", "This floor doesn't exist"),
            textarea("global.notfound.text", "Text", "The page you are looking for was moved or never existed."),
            text("global.notfound.button", "Button label", "Back to Home"),
        ]),
    ],
};
