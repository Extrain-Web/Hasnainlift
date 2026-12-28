import { useContent } from "../../../../content/ContentProvider";
import MediaEmbed from "../../../Shared/MediaEmbed";
import SmartLink from "../../../Shared/SmartLink";
import { arr, isOn } from "../../../../lib/content";


const btn1 = "group inline-flex items-center gap-2 rounded-xl bg-teal-500 px-7 py-4 text-sm font-semibold tracking-wide text-white shadow-xl shadow-teal-500/25 transition hover:-translate-y-0.5 hover:bg-teal-400";
const btn2 = "inline-flex items-center gap-2 rounded-xl border border-amber-400/70 bg-slate-950/50 px-7 py-4 text-sm font-semibold tracking-wide text-amber-400 transition hover:-translate-y-0.5 hover:bg-amber-400 hover:text-slate-950";
const btn3 = "inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-7 py-4 text-sm font-semibold tracking-wide text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/20";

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
            {heroImage && (
                <img
                    src={heroImage}
                    alt={c("home.hero.imageAlt")}
                    className={`absolute inset-0 h-full w-full object-cover lg:object-center ${phoneImage ? "hidden lg:block" : (focus[c("home.hero.mobileFocus")] ?? focus.center)}`}
                />
            )}
            {phoneImage && <img src={phoneImage} alt={c("home.hero.imageAlt")} className="absolute inset-x-0 top-0 h-[64svh] w-full object-cover object-top lg:hidden" />}
            <MediaEmbed url={c("home.hero.video")} background poster={heroImage} title={c("home.hero.imageAlt")} />
            {/* Overlays */}
            <div className={`absolute inset-0 ${shades[c("home.hero.shade")] ?? shades.light}`} />
            {/* Darker only behind the text, so the photo stays clear around it */}
            <div className="absolute inset-0 hidden bg-gradient-to-r from-slate-950/90 via-slate-950/55 via-45% to-transparent to-65% lg:block" />
            <div className="absolute inset-x-0 top-0 h-[64svh] bg-gradient-to-t from-slate-950 via-slate-950/50 via-25% to-transparent to-60% lg:hidden" />
            <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-slate-950 to-transparent" />

            {/* Content */}
            <div className="relative mx-auto w-full max-w-site px-5 pt-[46svh] pb-16 sm:px-10 lg:pt-32 lg:pb-20 lg:px-16 xl:px-24">
                <div className="mx-auto flex max-w-2xl flex-col items-center text-center lg:mx-0 lg:items-start lg:text-left">
                    <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-slate-950/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-amber-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                        {c("home.hero.badge")}
                    </span>

                    <h1 className="mt-6 text-4xl leading-tight font-semibold text-white sm:text-5xl xl:text-6xl">
                        {c("home.hero.line1")}
                        <span className="block bg-gradient-to-r from-teal-300 to-amber-400 bg-clip-text text-transparent">
                            {c("home.hero.line2")}
                        </span>
                    </h1>

                    <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-100 sm:text-lg">
                        {c("home.hero.text")}
                    </p>

                    {/* Buttons */}
                    {buttons.length > 0 && (
                        <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
                            {buttons.map((button, index) => {
                                const style = buttonStyles[button.style] ? button.style : "primary";
                                const className = buttonStyles[style];
                                const icon =
                                    style === "primary" ? (
                                        <svg viewBox="0 0 24 24" className="h-4 w-4 transition group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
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
                    <div className="mt-14 grid w-full max-w-xl gap-6 border-t border-white/10 pt-8" style={{ gridTemplateColumns: `repeat(${Math.min(stats.length, 4)}, minmax(0, 1fr))` }}>
                        {stats.map((stat, index) => (
                            <div key={index}>
                                <p className="text-3xl font-semibold text-white">{stat.value}</p>
                                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-200">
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
