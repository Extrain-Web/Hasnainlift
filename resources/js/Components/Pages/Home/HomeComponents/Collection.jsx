import { useEffect, useState } from "react";
import { Link } from "react-router";
import Reveal from "../../../Shared/Reveal";
import SectionHeading from "../../../Shared/SectionHeading";
import Icon from "../../../Shared/Icon";
import { useContent } from "../../../../content/ContentProvider";
import { isOn, isYes } from "../../../../lib/content";
import { productList, specRows } from "../../../../lib/details";


const Collection = () => {
    const { c } = useContent();
    const all = productList(c);
    const featured = all.filter((p) => isYes(p.featured));
    const products = featured.length ? featured : all.slice(0, 8);
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const total = products.length;

    const go = (index) => total && setActive((index + total) % total);

    // Auto-play, pauses while the mouse is over the carousel
    useEffect(() => {
        if (paused || total < 2) return;
        const timer = setInterval(() => setActive((a) => (a + 1) % total), 4000);
        return () => clearInterval(timer);
    }, [paused, total]);

    if (!isOn(c("home.range.show"))) return null;
    return (
        <section className="relative overflow-hidden bg-[#0b0f14] py-24 lg:py-28">
            <div className="pointer-events-none absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/10 blur-3xl" />

            <div className="relative mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <SectionHeading title={c("home.range.title")} subtitle={c("home.range.subtitle")} />

                {total > 0 && (
                <>

                {/* Controls with lift-style LED counter */}
                <Reveal delay={100} className="mt-8 flex justify-center">
                    <div className="flex items-center gap-3 rounded-full border border-white/10 bg-gradient-to-b from-slate-700/60 to-slate-900/80 p-2 shadow-xl shadow-black/40">
                        <button
                            type="button"
                            aria-label="Previous product"
                            onClick={() => go(active - 1)}
                            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/30 bg-slate-900 text-white transition hover:border-amber-400 hover:text-amber-400"
                        >
                            <Icon name="prev" />
                        </button>
                        <div className="rounded-lg border border-red-500/30 bg-black px-4 py-1.5 font-mono shadow-[inset_0_0_12px_rgba(239,68,68,0.35)]">
                            <span className="text-lg font-bold text-red-500">{String(Math.min(active, total - 1) + 1).padStart(2, "0")}</span>
                            <span className="ml-1 text-xs text-red-500/60">/{total}</span>
                        </div>
                        <button
                            type="button"
                            aria-label="Next product"
                            onClick={() => go(active + 1)}
                            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/30 bg-slate-900 text-white transition hover:border-amber-400 hover:text-amber-400"
                        >
                            <Icon name="next" />
                        </button>
                    </div>
                </Reveal>

                {/* 3D carousel */}
                <Reveal delay={200}>
                    <div
                        className="relative mt-10 h-[440px]"
                        onMouseEnter={() => setPaused(true)}
                        onMouseLeave={() => setPaused(false)}
                    >
                        {products.map((product, index) => {
                            let offset = index - Math.min(active, total - 1);
                            if (offset > total / 2) offset -= total;
                            if (offset < -total / 2) offset += total;
                            const distance = Math.abs(offset);
                            const isActive = offset === 0;

                            return (
                                <div
                                    key={index}
                                    onClick={() => !isActive && go(index)}
                                    style={{
                                        transform: `translateX(calc(-50% + ${offset * 62}%)) scale(${1 - distance * 0.14})`,
                                        zIndex: 20 - distance,
                                        opacity: distance > 2 ? 0 : 1 - distance * 0.3,
                                        filter: isActive ? "none" : `blur(${distance * 1.5}px)`,
                                        pointerEvents: distance > 2 ? "none" : "auto",
                                    }}
                                    className={`absolute top-0 left-1/2 w-[280px] overflow-hidden rounded-3xl border bg-slate-900 transition-all duration-700 ease-out sm:w-[330px] ${
                                        isActive
                                            ? "border-amber-400/70 shadow-[0_0_40px_rgba(220,174,76,0.35)]"
                                            : "cursor-pointer border-white/10 shadow-xl shadow-black/50"
                                    }`}
                                >
                                    <div className="h-52 overflow-hidden">
                                        <img src={product.image} alt={product.name ?? ""} className="h-full w-full object-cover" />
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-2xl font-semibold tracking-wide text-white uppercase">{product.name ?? ""}</h3>
                                        <p className="mt-2 text-sm text-slate-400">{product.description || specRows(product.specs).slice(0, 2).map((row) => row.value).join(". ")}</p>
                                        <Link
                                            to={isOn(c("products.detail.show")) ? product.path : "/products"}
                                            className="group mt-5 inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-bold tracking-[0.15em] text-slate-950 uppercase transition hover:bg-amber-400"
                                        >
                                            {c("home.range.buttonLabel")}
                                            <Icon name="arrow" className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </Reveal>

                {/* Dots */}
                <div className="mt-6 flex justify-center gap-2">
                    {products.map((product, index) => (
                        <button
                            key={index}
                            type="button"
                            aria-label={`Show ${product.name ?? index + 1}`}
                            onClick={() => go(index)}
                            className={`h-2.5 rounded-full transition-all duration-300 ${
                                index === Math.min(active, total - 1) ? "w-8 bg-amber-500" : "w-2.5 bg-white/25 hover:bg-white/50"
                            }`}
                        />
                    ))}
                </div>
                </>
                )}
            </div>
        </section>
    );
};

export default Collection;
