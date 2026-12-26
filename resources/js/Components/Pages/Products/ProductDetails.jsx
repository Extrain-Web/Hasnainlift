import { useParams } from "react-router";
import DetailPage from "../../Shared/DetailPage";
import NotFound from "../NotFound/NotFound";
import { useContent } from "../../../content/ContentProvider";
import { arr, isOn, lines } from "../../../lib/content";
import { pictures, productList, specRows } from "../../../lib/details";

const ProductDetails = () => {
    const { c } = useContent();
    const { slug } = useParams();
    const all = productList(c);
    const product = all.find((p) => p.slug === slug);
    if (!product || !isOn(c("products.detail.show"))) return <NotFound />;

    const features = lines(product.features);
    const others = all.filter((p) => p !== product);
    // Same category first
    const related = [...others.filter((p) => p.category === product.category), ...others.filter((p) => p.category !== product.category)];

    return (
        <DetailPage
            key={slug}
            title={product.name ?? ""}
            badge={product.category}
            summary={product.description}
            images={pictures(product)}
            details={lines(product.details)}
            features={features.length ? features : arr(c("products.detail.points")).map((p) => p.text).filter(Boolean)}
            specs={specRows(product.specs)}
            parent={{ path: "/products", label: c("products.hero.crumb") || "Products" }}
            labels={{
                overview: c("products.detail.overview"),
                features: c("products.detail.features"),
                specs: c("products.detail.specs"),
                note: c("products.detail.note"),
                related: c("products.detail.related"),
                inquire: c("products.detail.buttonLabel"),
            }}
            related={related.slice(0, 2).map((p) => ({ path: p.path, title: p.name ?? "", text: p.description, image: p.image }))}
        />
    );
};

export default ProductDetails;
