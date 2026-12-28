import { useState } from "react";
import PageHero from "../../Shared/PageHero";
import CTABanner from "../../Shared/CTABanner";
import Reveal from "../../Shared/Reveal";
import ProductCard from "../../Shared/ProductCard";
import usePageTitle from "../../../hooks/usePageTitle";
import { useContent } from "../../../content/ContentProvider";
import { arr, isOn } from "../../../lib/content";
import { productList } from "../../../lib/details";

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
                                <ProductCard product={product} />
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
