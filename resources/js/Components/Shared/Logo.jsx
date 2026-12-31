import { useContent } from "../../content/ContentProvider";
import { isOn } from "../../lib/content";

// full = the complete logo with name and slogan (footer, catalogues), when one is set.
// Company logo: the image uploaded in Site Settings, or the built-in lift icon until there is one.
const Logo = ({ subtitle = false, small = false, full = false }) => {
    const { c } = useContent();
    const name = String(c("global.company.name") ?? "");
    const logo = c("global.company.logo");
    const showName = !logo || isOn(c("global.company.logoWithName"));

    const fullLogo = full && c("global.company.logoFull");
    if (fullLogo) return <img src={fullLogo} alt={name} className={`w-auto object-contain ${small ? "h-14" : "h-36"}`} />;

    return (
        <span className="flex min-w-0 items-center gap-3">
            {logo ? (
                <img src={logo} alt={showName ? "" : name} className={`w-auto object-contain ${small ? "h-8 max-w-28" : "h-12 max-w-44"}`} />
            ) : (
                <span
                    className={`flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 ${
                        small ? "h-8 w-8" : "h-11 w-11 shadow-lg shadow-teal-500/30"
                    }`}
                >
                    <svg viewBox="0 0 24 24" className={small ? "h-4 w-4 text-white" : "h-6 w-6 text-white"} fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="5" y="3" width="14" height="18" rx="2" />
                        <path d="M9 9l3-3 3 3M9 15l3 3 3-3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </span>
            )}
            {showName && (
                <span className="min-w-0 leading-tight">
                    <span className={`block font-extrabold tracking-wide text-white ${small ? "text-sm" : "text-lg"}`}>{name.toUpperCase()}</span>
                    {subtitle && (
                        <span className="block text-[10px] font-medium tracking-[0.16em] text-amber-400 sm:tracking-[0.3em] uppercase">{c("global.company.logoSubtitle")}</span>
                    )}
                </span>
            )}
        </span>
    );
};

export default Logo;
