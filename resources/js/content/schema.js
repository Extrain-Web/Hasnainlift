// ============================================================================
// CONTENT SCHEMA — the single list of everything an admin can edit on the site.
//
// groups[]            -> shown as pages in the admin "Pages" area (Home, About, ...)
//   sections[]        -> collapsible blocks inside a page (Hero, FAQ, ...)
//     fields[]        -> one editable value each
//
// field = {
//   key:     "home.hero.title"        unique, dotted: <group>.<section>.<name>
//   label:   "Main heading"
//   type:    "text" | "textarea" | "image" | "video" | "url" | "list" | "toggle" | "select"
//            toggle: saved value is "yes" or "no".   select: options = [{ value, label }], saved value = option value.
//   default: the value used until an admin changes it (list default = array of objects)
//   help:    optional hint shown under the input
//   // lists only:
//   itemFields: [{ key, label, type, help?, options? }]   (types: text | textarea | image | video | url | toggle | select | list)
//   an itemFields entry may itself be a nested list: { key, label, type:"list", itemFields, itemTitleKey, itemLabel }
//   itemTitleKey: "title"            which item field names the row in the editor
//   itemLabel: "Question"            singular word for "Add Question"
// }
//
// The public site reads values with  const { c } = useContent();  c("home.hero.title")
// The admin panel builds its forms from this file. Values saved in the database override defaults.
// ============================================================================

// The groups live in content/groups/*.js (one file per page) and are listed here in admin order.
import global from "./groups/global";
import home from "./groups/home";
import about from "./groups/about";
import products from "./groups/products";
import services from "./groups/services";
import drawings from "./groups/drawings";
import projects from "./groups/projects";
import media from "./groups/media";
import contact from "./groups/contact";

import pages from "./groups/pages";
import { showToggle } from "./helpers";

// Every section of every page gets a "Show this section on the website" switch at the top
// (Site Settings, Custom Pages, SEO and the Home layout list are exempt).
const NO_TOGGLE_GROUPS = ["global", "pages"];
const NO_TOGGLE_SECTIONS = ["seo", "layout"];
const withShowToggles = (group) =>
    NO_TOGGLE_GROUPS.includes(group.id)
        ? group
        : {
              ...group,
              sections: group.sections.map((s) => {
                  const key = `${group.id}.${s.id}.show`;
                  if (NO_TOGGLE_SECTIONS.includes(s.id) || s.fields.some((f) => f.key === key)) return s;
                  return { ...s, fields: [showToggle(`${group.id}.${s.id}`), ...s.fields] };
              }),
          };

export const groups = [global, home, about, products, services, drawings, projects, media, contact, pages].map(withShowToggles);

// Flat { key: default } map built from the schema above
export const allFields = groups.flatMap((g) => g.sections.flatMap((s) => s.fields));
export const defaults = Object.fromEntries(allFields.map((f) => [f.key, f.default]));
