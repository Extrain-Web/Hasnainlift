import { useState } from "react";
import { Link } from "react-router";
import Icon from "./Icon";
import InquireLink from "./InquireLink";
import { useContent } from "../../content/ContentProvider";
import { isOn } from "../../lib/content";
import { specRows } from "../../lib/details";

// One product: whole picture (tap the small one to see the door), model number and details
const ProductCard = ({ product }) => {
    const { c } = useContent();
    const hasDetails = isOn(c("products.detail.show"));
    const name = product.name ?? "";
    const [showDoor, setShowDoor] = useState(false);
    const main = showDoor ? product.doorImage : product.image;
    const small = showDoor ? product.image : product.doorImage;
    const own = String(product.image ?? "").startsWith("/images/products/");

    const about = [product.name, product.code].filter(Boolean).join(" ");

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
                        <img src={small} alt="" loading="lazy" className="aspect-[4/5] w-full object-contain" />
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
                    <InquireLink
                        about={about}
                        className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold tracking-wider text-slate-950 uppercase transition hover:bg-amber-400"
                    >
                        <Icon name="whatsapp" className="h-4 w-4" />
                        {c("products.catalogue.inquireLabel")}
                    </InquireLink>
                </div>
            </div>
        </article>
    );
};

export default ProductCard;
