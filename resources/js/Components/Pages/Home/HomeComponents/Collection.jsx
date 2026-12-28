import { Link } from "react-router";
import Reveal from "../../../Shared/Reveal";
import SectionHeading from "../../../Shared/SectionHeading";
import ProductCard from "../../../Shared/ProductCard";
import Icon from "../../../Shared/Icon";
import { useContent } from "../../../../content/ContentProvider";
import { isYes } from "../../../../lib/content";
import { productList } from "../../../../lib/details";

// Products marked "Show on Home page", with picture and details
const Collection = () => {
    const { c } = useContent();
    const all = productList(c);
    const featured = all.filter((p) => isYes(p.featured));
    const products = featured.length ? featured : all.slice(0, 6);
    if (products.length === 0) return null;

    return (
        <section className="bg-[#0b0f14] py-20 lg:py-24">
            <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <SectionHeading title={c("home.range.title")} subtitle={c("home.range.subtitle")} />
                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                    {products.map((product, index) => (
                        <Reveal key={product.path} delay={(index % 3) * 80} className="h-full">
                            <ProductCard product={product} />
                        </Reveal>
                    ))}
                </div>
                {c("home.range.buttonLabel") && (
                    <div className="mt-12 text-center">
                        <Link
                            to="/products"
                            className="group inline-flex items-center gap-2 rounded-xl bg-amber-500 px-8 py-4 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
                        >
                            {c("home.range.buttonLabel")}
                            <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Collection;
