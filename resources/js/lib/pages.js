// Helpers for the admin-editable menu and the custom pages.
import { arr, isOn, isYes } from "./content";

// "/About-Us/" -> "about-us"
export const cleanSlug = (value) =>
    String(value ?? "")
        .trim()
        .replace(/^\/+|\/+$/g, "")
        .toLowerCase();

// All custom pages that are switched on and have a title and a usable slug
export const customPages = (c) =>
    arr(c("pages.custom"))
        .map((page) => ({ ...page, slug: cleanSlug(page.slug) }))
        .filter((page) => page.slug && isOn(page.show));

export const findCustomPage = (c, slug) => {
    const wanted = cleanSlug(slug);
    return wanted ? customPages(c).find((page) => page.slug === wanted) : undefined;
};

const sameLink = (a, b) => String(a ?? "").trim().replace(/\/+$/, "").toLowerCase() === String(b ?? "").trim().replace(/\/+$/, "").toLowerCase();

// Custom pages that asked to appear in the menus: [{ label, link }]
const menuPages = (c) =>
    customPages(c)
        .filter((page) => isYes(page.inMenu))
        .map((page) => ({ label: page.title || page.slug, link: `/${page.slug}` }));

const withoutDuplicates = (items) => items.filter((item, i) => items.findIndex((other) => sameLink(other.link, item.link)) === i);

// Header menu: configured items first, then custom pages marked "show in menu".
export const headerMenu = (c) =>
    withoutDuplicates(
        [
            ...arr(c("global.nav.items"))
                .filter((item) => isOn(item.show) && (item.label || item.link))
                .map((item) => ({ label: String(item.label ?? ""), link: String(item.link ?? "/") || "/" })),
            ...menuPages(c),
        ]
    );

// Footer links: configured links first, then custom pages marked "show in menu".
export const footerLinks = (c) =>
    withoutDuplicates(
        [
            ...arr(c("global.footer.links"))
                .filter((item) => item.name || item.link)
                .map((item) => ({ label: String(item.name ?? ""), link: String(item.link ?? "") })),
            ...menuPages(c),
        ]
    );

// Label of the "Home" item (used in the breadcrumb of inner pages)
export const homeLabel = (c) => {
    const home = arr(c("global.nav.items")).find((item) => String(item.link ?? "").trim() === "/");
    return (home && home.label) || "Home";
};

// Social links that are switched on and have an address
export const socialLinks = (c) =>
    arr(c("global.social.items"))
        .filter((item) => isOn(item.show) && String(item.url ?? "").trim())
        .map((item) => ({ name: item.name || item.icon || "", icon: item.icon || "external", url: String(item.url).trim() }));
