import { useState } from "react";
import { Link } from "react-router";
import PageHero from "../../Shared/PageHero";
import CTABanner from "../../Shared/CTABanner";
import Reveal from "../../Shared/Reveal";
import usePageTitle from "../../../hooks/usePageTitle";
import { useContent } from "../../../content/ContentProvider";
import { arr, isOn } from "../../../lib/content";
import { productList, specRows } from "../../../lib/details";

const Products = () => {
    const { c } = useContent();
    usePageTitle(c("products.seo.title"), c("products.seo.description"));
    const allProducts = productList(c);
    const categories = [
        c("products.catalogue.allLabel"),
        ...arr(c("products.categories"))
            .map((item) => item.name ?? "")
            .filter((name) => name && allProducts.some((p) => p.category === name)),
    ];
    const allLabel = categories[0];
    const hasDetails = isOn(c("products.detail.show"));
    const [category, setCategory] = useState("");

    const current = categories.includes(category) && category ? category : allLabel;
    const products = allProducts.filter((p) => current === allLabel || p.category === current);

    return (
        <div className={`bg-slate-950 ${isOn(c("products.hero.show")) ? "" : "pt-24"}`}>
            {isOn(c("products.hero.show")) && (
                <PageHero
                    eyebrow={c("products.hero.eyebrow")}
                    title={c("products.hero.title")}
                    highlight={c("products.hero.highlight")}
                    subtitle={c("products.hero.subtitle")}
                    image={c("products.hero.image")}
                    crumb={c("products.hero.crumb")}
                />
            )}

{isOn(c("products.catalogue.show")) && (
            <section className="py-20">
                <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                    {/* Category tabs */}
                    <div role="tablist" className="flex flex-wrap justify-center gap-3">
                        {categories.map((name) => (
                            <button
                                key={name}
                                type="button"
                                role="tab"
                                aria-selected={current === name}
                                onClick={() => setCategory(name)}
                                className={`rounded-full border px-6 py-2.5 text-sm font-semibold transition ${
                                    current === name
                                        ? "border-amber-400 bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30"
                                        : "border-white/15 bg-white/5 text-slate-300 hover:border-white/40 hover:text-white"
                                }`}
                            >
                                {name}
                            </button>
                        ))}
                    </div>

                    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                        {products.map((product, index) => (
                            <Reveal key={product.path} delay={(index % 3) * 80} className="h-full">
                                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-all duration-500 hover:-translate-y-2 hover:border-amber-400/50 hover:shadow-2xl hover:shadow-amber-500/10">
                                    <div className="relative aspect-[4/5] overflow-hidden bg-slate-900">
                                        {hasDetails ? (
                                            <Link to={product.path} tabIndex={-1} aria-hidden="true">
                                                <img src={product.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                                            </Link>
                                        ) : (
                                            <img src={product.image} alt={product.name ?? ""} loading="lazy" className="h-full w-full object-cover" />
                                        )}
                                        <span className="absolute top-4 left-4 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-semibold text-amber-400 backdrop-blur">
                                            {product.category ?? ""}
                                        </span>
                                        {product.code && (
                                            <span className="absolute right-4 bottom-4 rounded-lg bg-amber-500 px-3 py-1.5 text-sm font-bold tracking-wider text-slate-950 shadow-lg shadow-black/40">
                                                {product.code}
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex flex-1 flex-col p-6">
                                        <h3 className="text-2xl font-semibold text-white uppercase">
                                            {hasDetails ? <Link to={product.path} className="transition hover:text-amber-400">{product.name ?? ""}</Link> : product.name ?? ""}
                                        </h3>
                                        {product.description && <p className="mt-2 text-sm leading-relaxed text-slate-400">{product.description}</p>}
                                        <dl className="mt-4 divide-y divide-white/10 text-sm">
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
                                                to={`/contact?product=${encodeURIComponent([product.name, product.code].filter(Boolean).join(" "))}`}
                                                className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold tracking-wider text-slate-950 uppercase transition hover:bg-amber-400"
                                            >
                                                {c("products.catalogue.inquireLabel")}
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>

                    {products.length === 0 && (
                        <p className="mt-16 text-center text-slate-400">{c("products.catalogue.emptyText")}</p>
                    )}
                </div>
            </section>
            )}

            {isOn(c("products.cta.show")) && <CTABanner title={c("products.cta.title")} text={c("products.cta.text")} />}
        </div>
    );
};

export default Products;
