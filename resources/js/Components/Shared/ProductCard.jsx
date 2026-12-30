import { useState } from "react";
import { Link } from "react-router";
import { useContent } from "../../content/ContentProvider";
import { isOn } from "../../lib/content";
import { specRows } from "../../lib/details";

// One product: whole picture (tap the small one to see the door), model number and details
// light = white, classic version (home page)
const ProductCard = ({ product, light = false }) => {
    const { c } = useContent();
    const hasDetails = isOn(c("products.detail.show"));
    const name = product.name ?? "";
    const [showDoor, setShowDoor] = useState(false);
    const main = showDoor ? product.doorImage : product.image;
    const small = showDoor ? product.image : product.doorImage;
    const own = String(product.image ?? "").startsWith("/images/products/");

    const inquire = `/contact?product=${encodeURIComponent([product.name, product.code].filter(Boolean).join(" "))}`;

    if (light) {
        return (
            <article className="flex h-full flex-col gap-6 border border-line bg-white p-5 sm:flex-row sm:gap-8 sm:p-7">
                <div className="relative aspect-[4/5] w-full shrink-0 self-start overflow-hidden bg-slate-100 sm:w-[48%]">
                    <img src={main} alt={showDoor ? `${name} - door` : name} loading="lazy" className={`h-full w-full ${own ? "object-contain" : "object-cover"}`} />
                    {product.doorImage && (
                        <button
                            type="button"
                            onClick={() => setShowDoor(!showDoor)}
                            aria-label={showDoor ? `Show the cabin of ${name}` : `Show the door of ${name}`}
                            className="absolute right-3 bottom-3 w-[21%] bg-white p-1 shadow-md transition-shadow hover:shadow-xl focus-visible:outline-2 focus-visible:outline-amber-500"
                        >
                            <img src={small} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover" />
                            <span className="block pt-1 text-center text-xs font-medium text-ink">{showDoor ? c("products.catalogue.cabinLabel") : c("products.catalogue.doorLabel")}</span>
                        </button>
                    )}
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                    <h3 className="font-classic text-2xl leading-snug font-semibold text-ink">
                        {hasDetails ? (
                            <Link to={product.path} className="hover:text-gold">
                                {name}
                            </Link>
                        ) : (
                            name
                        )}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">{[product.category, product.code].filter(Boolean).join(", ")}</p>
                    {product.description && <p className="mt-3 text-sm leading-relaxed text-slate-600">{product.description}</p>}
                    <dl className="mt-4 divide-y divide-line border-t border-line text-sm">
                        {specRows(product.specs).map((row, i) => (
                            <div key={i} className="flex gap-4 py-2.5">
                                {row.label && <dt className="w-20 shrink-0 text-slate-500">{row.label}</dt>}
                                <dd className="min-w-0 text-ink">{row.value}</dd>
                            </div>
                        ))}
                    </dl>
                    <div className="mt-auto flex flex-wrap items-center gap-6 pt-6 text-sm font-medium">
                        <Link to={inquire} className="rounded-sm border border-ink px-5 py-2.5 text-ink transition-colors hover:bg-ink hover:text-white">
                            {c("products.catalogue.inquireLabel")}
                        </Link>
                        {hasDetails && (
                            <Link to={product.path} className="text-gold underline-offset-4 hover:underline">
                                {c("products.catalogue.detailsLabel")}
                            </Link>
                        )}
                    </div>
                </div>
            </article>
        );
    }

    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-all duration-500 hover:-translate-y-2 hover:border-amber-400/50 hover:shadow-2xl hover:shadow-amber-500/10">
            <div className="relative aspect-[4/5] overflow-hidden bg-slate-900">
                {/* The whole picture is always visible; a soft copy fills any space around it */}
                {!own && <img src={main} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full scale-125 object-cover opacity-50 blur-xl" />}
                <img src={main} alt={showDoor ? `${name} - door` : name} loading="lazy" className="relative h-full w-full object-contain" />
                {product.doorImage && (
                    <button
                        type="button"
                        onClick={() => setShowDoor(!showDoor)}
                        aria-label={showDoor ? `Show the cabin of ${name}` : `Show the door of ${name}`}
                        className="absolute right-3 bottom-3 w-[24%] overflow-hidden rounded-xl border-2 border-amber-400/80 bg-slate-950 shadow-xl shadow-black/60 transition hover:border-amber-300"
                    >
                        <img src={small} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover" />
                        <span className="block py-1 text-center text-[11px] font-semibold text-amber-300">{showDoor ? c("products.catalogue.cabinLabel") : c("products.catalogue.doorLabel")}</span>
                    </button>
                )}
            </div>
            <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3 text-xs font-semibold">
                    <span className="text-slate-400">{product.category ?? ""}</span>
                    {product.code && <span className="shrink-0 rounded-lg bg-amber-500 px-2.5 py-1 font-bold tracking-wider text-slate-950">{product.code}</span>}
                </div>
                <h3 className="mt-3 text-xl font-semibold text-white uppercase">
                    {hasDetails ? (
                        <Link to={product.path} className="transition hover:text-amber-400">
                            {name}
                        </Link>
                    ) : (
                        name
                    )}
                </h3>
                {product.description && <p className="mt-2 text-sm leading-relaxed text-slate-400">{product.description}</p>}
                <dl className="mt-3 divide-y divide-white/10 text-sm">
                    {specRows(product.specs).map((row, i) => (
                        <div key={i} className="flex gap-4 py-2.5">
                            {row.label && <dt className="w-24 shrink-0 font-semibold text-amber-400">{row.label}</dt>}
                            <dd className="min-w-0 text-slate-300">{row.value}</dd>
                        </div>
                    ))}
                </dl>
                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    {hasDetails && (
                        <Link
                            to={product.path}
                            className="rounded-lg border border-white/20 px-4 py-2 text-xs font-bold tracking-wider text-white uppercase transition hover:border-teal-400 hover:text-teal-300"
                        >
                            {c("products.catalogue.detailsLabel")}
                        </Link>
                    )}
                    <Link
                        to={inquire}

                        className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold tracking-wider text-slate-950 uppercase transition hover:bg-amber-400"
                    >
                        {c("products.catalogue.inquireLabel")}
                    </Link>
                </div>
            </div>
        </article>
    );
};

export default ProductCard;
