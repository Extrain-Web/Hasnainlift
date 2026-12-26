import { useEffect } from "react";
import { useContent } from "../content/ContentProvider";

// Sets the browser tab title (and meta description) for a page — good for SEO.
export default function usePageTitle(title, description) {
    const { c } = useContent();
    const site = c("global.company.name") || "Hasnain Lift";
    const fallback = c("global.company.fallbackTitle") || "Premium Elevator Solutions in Bangladesh";

    useEffect(() => {
        document.title = title ? `${title} | ${site}` : `${site} — ${fallback}`;
        if (description) {
            const meta = document.querySelector('meta[name="description"]');
            if (meta) meta.setAttribute("content", description);
        }
    }, [title, description, site, fallback]);
}
