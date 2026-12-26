import { PageHeader, Badge, Button, IconButton, SearchInput, FilterTabs } from "../UI";
import { initialProducts, PRODUCT_CATEGORIES } from "../data";

const Products = () => {
    const tabs = [
        { label: "All", count: initialProducts.length },
        ...PRODUCT_CATEGORIES.map((category) => ({
            label: category,
            count: initialProducts.filter((p) => p.category === category).length,
        })),
    ];

    return (
        <div className="space-y-6">
            <PageHeader title="Products" subtitle="Manage the product collection shown on the website.">
                <Button icon="plus">Add Product</Button>
            </PageHeader>

            <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-4 lg:flex-row lg:items-center lg:justify-between">
                <FilterTabs items={tabs} />
                <SearchInput placeholder="Search products..." />
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {/* Add new card */}
                <button
                    type="button"
                    className="group flex min-h-[320px] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-white/10 text-slate-500 transition hover:border-amber-400/50 hover:text-amber-400"
                >
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-2xl transition group-hover:bg-amber-500/10">+</span>
                    <span className="font-medium">Add New Product</span>
                    <span className="text-xs">Image, name, category & description</span>
                </button>

                {initialProducts.map((product) => (
                    <div
                        key={product.id}
                        className="group overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 transition hover:-translate-y-1 hover:border-white/20"
                    >
                        <div className="relative h-44 overflow-hidden">
                            <img src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                            <span className="absolute top-3 left-3 rounded-lg bg-slate-950/80 px-2.5 py-1 text-xs text-slate-200 backdrop-blur">
                                {product.category}
                            </span>
                            <span className="absolute top-3 right-3">
                                <Badge tone={product.published ? "green" : "slate"}>{product.published ? "Published" : "Draft"}</Badge>
                            </span>
                        </div>
                        <div className="p-5">
                            <h3 className="font-semibold text-white">{product.name}</h3>
                            <p className="mt-1 line-clamp-2 text-sm text-slate-400">{product.description}</p>
                            <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4">
                                <span className="text-xs text-slate-500">Updated 2 days ago</span>
                                <div className="flex gap-2">
                                    <IconButton icon="eye" label="Preview" />
                                    <IconButton icon="edit" label="Edit" />
                                    <IconButton icon="trash" label="Delete" tone="danger" />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Products;
