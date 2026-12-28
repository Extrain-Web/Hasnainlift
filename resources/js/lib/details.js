// Addresses of the product and service detail pages: "Capsule Lift" -> /products/capsule-lift
import { arr, isOn, isVisible, lines } from "./content";

export const slugify = (value) =>
    String(value ?? "")
        .toLowerCase()
        .replace(/&/g, " and ")
        .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
        .replace(/^-+|-+$/g, "");

// Visible items with their page address. Two items with the same name get "-2", "-3"...
const withPaths = (items, nameKey, base) => {
    const used = {};
    return items
        .filter((item) => isVisible(item.visible))
        .map((item, index) => {
            const name = slugify(item[nameKey]) || `item-${index + 1}`;
            used[name] = (used[name] ?? 0) + 1;
            const slug = used[name] > 1 ? `${name}-${used[name]}` : name;
            return { ...item, slug, path: `${base}/${slug}` };
        });
};

export const productList = (c) => withPaths(arr(c("products.items")), "name", "/products");
export const serviceList = (c) => withPaths(arr(c("services.offer.items")), "title", "/services");

export const completedProjects = (c) =>
    isOn(c("projects.completed.show")) ? arr(c("projects.completed.items")).filter((p) => isVisible(p.show) && (p.name || p.image)) : [];

// "Capacity: 6 persons" per line -> [{ label, value }]
export const specRows = (value) =>
    lines(value).map((line) => {
        const at = line.indexOf(":");
        return at > 0 ? { label: line.slice(0, at).trim(), value: line.slice(at + 1).trim() } : { label: "", value: line };
    });

// Main picture first, then the extra pictures
export const pictures = (item) => [item.image, ...arr(item.gallery).map((g) => g.image)].filter(Boolean);
