import { Link } from "react-router";
import ClassicHeading from "../../../Shared/ClassicHeading";
import CatalogueSlider from "../../../Shared/CatalogueSlider";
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
        <section className="bg-paper py-20 lg:py-24">
            <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16">
                <ClassicHeading eyebrow={c("home.range.eyebrow")} title={c("home.range.title")} subtitle={c("home.range.subtitle")} />
                <div className="mt-10">
                    <CatalogueSlider products={products} />
                </div>
                {c("home.range.buttonLabel") && (
                    <div className="mt-10 text-center">
                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 rounded-sm bg-ink px-8 py-3.5 text-base font-medium text-white transition-colors hover:bg-slate-700"
                        >
                            {c("home.range.buttonLabel")}
                            <Icon name="arrow" className="h-4 w-4" />
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Collection;
