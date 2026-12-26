import { createContext, useContext, useMemo } from "react";
import { defaults } from "./schema";

// Values saved by the admin panel are injected by Laravel as window.__CONTENT__ (see app.blade.php).
// Anything not saved yet falls back to the default written in schema.js.
const overrides = typeof window !== "undefined" ? window.__CONTENT__ || {} : {};

const ContentContext = createContext({ c: (key) => defaults[key] });

export function ContentProvider({ children }) {
    const value = useMemo(
        () => ({
            // c("home.hero.title") -> saved value, or the default when nothing was saved
            c: (key) => (overrides[key] !== undefined && overrides[key] !== null ? overrides[key] : defaults[key]),
        }),
        []
    );
    return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useContent = () => useContext(ContentContext);
