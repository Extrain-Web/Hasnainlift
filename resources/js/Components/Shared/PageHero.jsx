import { Link } from "react-router";
import Icon from "./Icon";
import { useContent } from "../../content/ContentProvider";
import { homeLabel } from "../../lib/pages";

// Top banner for inner pages (About, Contact, ...)
const PageHero = ({ eyebrow, title, highlight, subtitle, image, crumb }) => {
    const { c } = useContent();
    return (
        <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-slate-950">
            {image && <img src={image} alt="" className="animate-fade-in absolute inset-0 h-full w-full object-cover" />}
            <div className="absolute inset-0 bg-slate-950/75" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />
            <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[800px] -translate-x-1/2 rounded-full bg-teal-500/15 blur-3xl" />

            <div className="relative mx-auto w-full max-w-site px-5 pt-36 pb-24 text-center sm:px-10 lg:px-16 xl:px-24">
                {eyebrow && (
                    <span className="animate-fade-in inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-amber-400">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
                        {eyebrow}
                    </span>
                )}

                <h1 className="animate-fade-in mx-auto mt-6 max-w-4xl text-4xl leading-tight font-semibold text-white sm:text-5xl lg:text-6xl">
                    {title}{" "}
                    {highlight && (
                        <span className="bg-gradient-to-r from-teal-300 to-amber-400 bg-clip-text text-transparent">
                            {highlight}
                        </span>
                    )}
                </h1>

                <p className="animate-fade-in mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                    {subtitle}
                </p>

                {/* Breadcrumb */}
                <nav className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-slate-400 backdrop-blur-md">
                    <Link to="/" className="transition hover:text-white">
                        {homeLabel(c)}
                    </Link>
                    <Icon name="right" className="h-3.5 w-3.5" />
                    <span className="text-amber-400">{crumb}</span>
                </nav>
            </div>
        </section>
    );
};

export default PageHero;
