import { useContent } from "../../../../content/ContentProvider";
import MediaEmbed from "../../../Shared/MediaEmbed";
import SmartLink from "../../../Shared/SmartLink";
import { arr, isOn } from "../../../../lib/content";


const btn = "inline-flex items-center gap-2 rounded-sm px-7 py-3.5 text-base font-medium transition-colors";
const btn1 = `${btn} bg-amber-500 text-slate-950 hover:bg-amber-400`;
const btn2 = `${btn} border border-white/60 text-white hover:bg-white hover:text-slate-950`;
const btn3 = `${btn} text-white underline decoration-white/40 underline-offset-8 hover:decoration-white`;

const buttonStyles = { primary: btn1, outline: btn2, ghost: btn3 };

// How dark the layer over the whole photo is (Home > Hero > "Photo brightness")
const shades = { light: "bg-slate-950/15", medium: "bg-slate-950/40", dark: "bg-slate-950/65" };

// Which part of a wide photo stays visible on narrow phone screens
const focus = { left: "object-[22%_50%]", center: "object-center", right: "object-[78%_50%]" };

const Hero = () => {
    const { c } = useContent();
    const heroImage = c("home.hero.image");
    const phoneImage = c("home.hero.mobileImage");
    const stats = arr(c("home.hero.stats")).filter((stat) => stat.value || stat.label);
    const buttons = arr(c("home.hero.buttons")).filter((button) => button.label);
    if (!isOn(c("home.hero.show"))) return null;
    const chatIcon = (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
        </svg>
    );
    return (
        <section className="relative flex min-h-screen items-center overflow-hidden bg-slate-950">
            {/* Background image (and optional video on top of it) */}
            {heroImage && phoneImage ? (
                /* Two pictures, one screen each. They used to be two <img> tags with
                   "hidden lg:block" and "lg:hidden": CSS hides one of them, but the
                   browser still downloads both. Inside a <picture> only the matching
                   source is fetched, so a phone no longer pays for the wide photo,
                   nor a desktop for the tall one. The classes below are the two old
                   ones merged: phone values plain, desktop values behind lg:. */
                <picture>
                    <source media="(min-width: 1024px)" srcSet={heroImage} />
                    <img
                        src={phoneImage}
                        alt={c("home.hero.imageAlt")}
                        fetchPriority="high"
                        decoding="async"
                        className="absolute inset-x-0 top-0 h-[64svh] w-full object-cover object-top lg:inset-0 lg:h-full lg:object-center"
                    />
                </picture>
            ) : (
                heroImage && (
                    <img
                        src={heroImage}
                        alt={c("home.hero.imageAlt")}
                        fetchPriority="high"
                        decoding="async"
                        className={`absolute inset-0 h-full w-full object-cover lg:object-center ${focus[c("home.hero.mobileFocus")] ?? focus.center}`}
                    />
                )
            )}
            <MediaEmbed url={c("home.hero.video")} background poster={heroImage} title={c("home.hero.imageAlt")} />
            {/* Overlays */}
            <div className={`absolute inset-0 ${shades[c("home.hero.shade")] ?? shades.light}`} />
            {/* Darker only behind the text, so the photo stays clear around it */}
            <div className="absolute inset-0 hidden bg-gradient-to-r from-slate-950/90 via-slate-950/55 via-45% to-transparent to-65% lg:block" />
            <div className="absolute inset-x-0 top-0 h-[64svh] bg-gradient-to-t from-slate-950 via-slate-950/50 via-25% to-transparent to-60% lg:hidden" />
            <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-slate-950 to-transparent" />

            {/* Content */}
            <div className="relative mx-auto w-full max-w-site px-5 pt-[51svh] pb-16 sm:px-10 lg:pt-32 lg:pb-20 lg:px-16 xl:px-24">
                <div className="mx-auto flex max-w-2xl flex-col items-center text-center lg:mx-0 lg:items-start lg:text-left">
                    {c("home.hero.badge") && <p className="text-base font-medium text-amber-300">{c("home.hero.badge")}</p>}

                    <h1 className="mt-4 font-classic text-4xl leading-[1.12] font-semibold text-balance text-white sm:text-5xl xl:text-6xl">
                        {c("home.hero.line1")} <span className="lg:block">{c("home.hero.line2")}</span>
                    </h1>

                    <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">{c("home.hero.text")}</p>

                    {/* Buttons */}
                    {buttons.length > 0 && (
                        <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
                            {buttons.map((button, index) => {
                                const style = buttonStyles[button.style] ? button.style : "primary";
                                const className = buttonStyles[style];
                                const icon =
                                    style === "primary" ? (
                                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                            <path d="M5 12h14M13 6l6 6-6 6" />
                                        </svg>
                                    ) : null;
                                return String(button.link ?? "").trim() ? (
                                    <SmartLink key={index} to={button.link} className={className}>
                                        {style === "ghost" && chatIcon}
                                        {button.label}
                                        {icon}
                                    </SmartLink>
                                ) : (
                                    <button key={index} type="button" className={className}>
                                        {style === "ghost" && chatIcon}
                                        {button.label}
                                        {icon}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                    {/* Stats */}
                    {stats.length > 0 && (
                    <div className="mt-12 grid w-full max-w-xl gap-6 border-t border-white/20 pt-7" style={{ gridTemplateColumns: `repeat(${Math.min(stats.length, 4)}, minmax(0, 1fr))` }}>
                        {stats.map((stat, index) => (
                            <div key={index}>
                                <p className="font-classic text-2xl font-semibold text-white">{stat.value}</p>
                                <p className="mt-1 text-sm text-slate-300">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Hero;
