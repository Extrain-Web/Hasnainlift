// Small builders so the schema files stay short and readable.

export const img = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const make = (type) => (key, label, def = "", help) => ({ key, label, type, default: def, ...(help ? { help } : {}) });

export const text = make("text");
export const textarea = make("textarea");
export const image = make("image");
export const video = make("video");
export const url = make("url");

// Yes/No switch. The saved value is the string "yes" or "no".
export const toggle = (key, label, def = "yes", help) => ({ key, label, type: "toggle", default: def, ...(help ? { help } : {}) });

// Drop-down. options = [{ value, label }, ...]; the saved value is the option's value string.
export const select = (key, label, options, def = "", help) => ({
    key,
    label,
    type: "select",
    options,
    default: def === "" && options[0] ? options[0].value : def,
    ...(help ? { help } : {}),
});

// Item field inside a list: it("title", "Title", "text", "optional help", [options for "select"])
// types: text | textarea | image | video | file | url | toggle | select
export const it = (key, label, type = "text", help, options) => ({
    key,
    label,
    type,
    ...(help ? { help } : {}),
    ...(options ? { options } : {}),
});

// Nested list inside a list item (default is always []).
export const itList = (key, label, itemFields, opts = {}) => ({
    key,
    label,
    type: "list",
    itemFields,
    itemTitleKey: opts.itemTitleKey || itemFields[0].key,
    itemLabel: opts.itemLabel || "Item",
    ...(opts.help ? { help: opts.help } : {}),
});

// "Show this section on the website" switch placed at the top of every section.
export const showToggle = (prefix, def = "yes") => toggle(`${prefix}.show`, "Show this section on the website", def, "Turn off to hide the whole section without deleting anything.");

// List field: the default is an array of plain objects
export const list = (key, label, def, itemFields, opts = {}) => ({
    key,
    label,
    type: "list",
    default: def,
    itemFields,
    itemTitleKey: opts.itemTitleKey || itemFields[0].key,
    itemLabel: opts.itemLabel || "Item",
    ...(opts.help ? { help: opts.help } : {}),
});

export const section = (id, label, fields) => ({ id, label, fields });

// Standard page hero (image + eyebrow + title + highlight + subtitle + breadcrumb)
export const heroSection = (page, d) =>
    section("hero", "Page Banner (top of page)", [
        image(`${page}.hero.image`, "Background image", d.image),
        text(`${page}.hero.eyebrow`, "Small label above the title", d.eyebrow),
        text(`${page}.hero.title`, "Title", d.title),
        text(`${page}.hero.highlight`, "Highlighted part of the title", d.highlight, "Shown in gradient colour after the title."),
        textarea(`${page}.hero.subtitle`, "Subtitle", d.subtitle),
        text(`${page}.hero.crumb`, "Breadcrumb label", d.crumb, "The page name shown after 'Home >' in the banner."),
    ]);

export const seoSection = (page, title, description) =>
    section("seo", "SEO (browser tab & Google)", [
        text(`${page}.seo.title`, "Page title", title, "Shown in the browser tab; the company name is added automatically."),
        textarea(`${page}.seo.description`, "Meta description", description, "Short summary shown in Google results."),
    ]);

export const ctaSection = (page, title = "", body = "") =>
    section("cta", "Call-to-Action Banner (bottom of page)", [
        text(`${page}.cta.title`, "Title", title, "Leave empty to use the default banner text from Site Settings."),
        textarea(`${page}.cta.text`, "Text", body, "Leave empty to use the default banner text from Site Settings."),
    ]);

export const headingFields = (prefix, title, subtitle) => [
    text(`${prefix}.title`, "Section heading", title),
    text(`${prefix}.subtitle`, "Section subtitle", subtitle),
];

export const ICON_HELP = "Pick the small icon shown with this item.";

const ICON_NAMES = ["phone", "mail", "pin", "headset", "clock", "shield", "award", "building", "bolt", "wrench", "box", "map", "target", "eye", "heart", "users", "gear", "leaf", "arrow", "check"];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
export const ICON_OPTIONS = ICON_NAMES.map((value) => ({ value, label: cap(value) }));

// Icon drop-down used inside list items
export const iconField = (key = "icon", label = "Icon") => it(key, label, "select", ICON_HELP, ICON_OPTIONS);

export const YES_NO_OPTIONS = [
    { value: "yes", label: "Yes" },
    { value: "no", label: "No" },
];
