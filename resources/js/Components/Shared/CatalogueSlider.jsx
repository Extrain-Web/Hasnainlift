import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import Icon from "./Icon";
import InquireLink from "./InquireLink";
import { useContent } from "../../content/ContentProvider";
import { isOn } from "../../lib/content";
import { specRows } from "../../lib/details";

const two = (n) => String(n).padStart(2, "0");

// Full screen picture; arrows go through the pictures of the same lift
const Viewer = ({ product, pictures, start, onClose }) => {
    const ref = useRef(null);
    const [at, setAt] = useState(start);
    const many = pictures.length > 1;
    const move = (step) => setAt((n) => (n + step + pictures.length) % pictures.length);

    useEffect(() => {
        const dialog = ref.current;
        dialog.showModal();
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "";
            dialog.close();
        };
    }, []);

    const button = "flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-white text-ink transition-colors hover:bg-amber-400";
    return (
        <dialog
            ref={ref}
            aria-label={product.name}
            onCancel={(e) => {
                e.preventDefault();
                onClose();
            }}
            onClick={(e) => e.target === e.currentTarget && onClose()}
            onKeyDown={(e) => {
                if (many && e.key === "ArrowRight") move(1);
                if (many && e.key === "ArrowLeft") move(-1);
            }}
            className="m-auto w-full max-w-5xl bg-transparent p-4 backdrop:bg-slate-950/90"
        >
            <div className="bg-white">
                <div className="flex items-center justify-between gap-4 border-b border-line py-2 pr-2 pl-5">
                    <p className="min-w-0 text-ink">
                        <span className="font-classic text-lg font-semibold">{product.name}</span>
                        <span className="ml-3 text-sm text-slate-600">{pictures[at].label}</span>
                    </p>
                    <button type="button" aria-label="Close" onClick={onClose} className={button}>
                        <Icon name="x" className="h-5 w-5" />
                    </button>
                </div>
                <div className="relative bg-gradient-to-b from-[#f3f4f5] to-[#dfe1e4] p-4 sm:px-20">
                    <img src={pictures[at].src} alt={`${product.name}, ${pictures[at].label}`} className="mx-auto h-[74svh] w-full object-contain" />
                    {many && (
                        <>
                            <button type="button" aria-label="Previous picture" onClick={() => move(-1)} className={`${button} absolute top-1/2 left-3 -translate-y-1/2`}>
                                <Icon name="arrow" className="h-5 w-5 rotate-180" />
                            </button>
                            <button type="button" aria-label="Next picture" onClick={() => move(1)} className={`${button} absolute top-1/2 right-3 -translate-y-1/2`}>
                                <Icon name="arrow" className="h-5 w-5" />
                            </button>
                        </>
                    )}
                </div>
            </div>
        </dialog>
    );
};

// One catalogue page: name in the circle, small details beside it, large pictures on the grey band, page number at the foot
const Page = ({ product, number, active, onOpen }) => {
    const { c } = useContent();
    const hasDetails = isOn(c("products.detail.show"));
    const name = product.name ?? "";
    const about = [product.name, product.code].filter(Boolean).join(" ");
    const tab = active ? undefined : -1; // links of the pages out of sight are skipped by the Tab key

    const pictures = product.cornerImage
        ? [
              { src: product.cornerImage, label: c("home.range.cornerLabel") },
              { src: product.insideImage, label: c("home.range.insideLabel") },
              { src: product.doorImage, label: c("home.range.doorLabel") },
          ].filter((p) => p.src)
        : [{ src: product.image, label: product.category ?? "" }].filter((p) => p.src);
    const zoom = (i, className) => (
        <button type="button" tabIndex={tab} aria-label={`Enlarge: ${name}, ${pictures[i].label}`} onClick={() => onOpen(product, pictures, i)} className="block max-w-full cursor-zoom-in transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
            <img src={pictures[i].src} alt="" loading="lazy" className={`w-auto max-w-full object-contain ${className}`} />
        </button>
    );

    return (
        <article className="relative grid h-full grid-rows-[auto_1fr_auto_auto] overflow-hidden bg-white px-4 pt-4 pb-3 sm:px-10 md:pt-6 md:pb-4 md:grid-cols-[auto_minmax(0,1fr)] md:grid-rows-[auto_1fr_auto] md:gap-x-10 lg:px-12">
            {/* Brushed gold disc with fine rings, behind the name */}
            <div aria-hidden="true" className="absolute -top-14 -left-12 h-36 w-36 md:-top-20 md:-left-16 md:h-56 md:w-56 rounded-full bg-[linear-gradient(135deg,#f8e3a8_0%,#dcae4c_42%,#a87a2a_78%,#e6c06a_100%)]">
                <span className="absolute inset-3 rounded-full border border-white/40" />
                <span className="absolute inset-7 rounded-full border border-white/25" />
            </div>

            <div className="relative ml-2 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[radial-gradient(circle_at_32%_24%,#2b405f_0%,#101c2e_62%,#0a1220_100%)] p-3 text-center text-white md:ml-4 md:h-44 md:w-44 md:p-5 shadow-lg shadow-ink/25">
                <span aria-hidden="true" className="absolute inset-1.5 rounded-full border border-amber-400/60 md:inset-2" />
                <h3 className="font-classic text-sm leading-tight font-semibold text-balance md:text-xl">{name}</h3>
                {product.code && <p className="mt-0.5 text-sm text-amber-300 md:mt-1.5 md:text-base">{product.code}</p>}
            </div>

            {/* Phones: enquiry button beside the name, below the arrows */}
            <InquireLink about={about} tabIndex={tab} className="absolute top-[4.75rem] right-4 flex items-center gap-2 rounded-sm border border-ink px-4 py-2 text-sm font-medium text-ink md:hidden">
                <Icon name="whatsapp" className="h-4 w-4" />
                {c("products.catalogue.inquireLabel")}
            </InquireLink>

            <div className="relative order-3 mt-3 md:order-none md:mt-0 md:self-center">
                <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs md:gap-x-6 md:gap-y-3 md:text-sm lg:grid-cols-4">
                    {specRows(product.specs).map((row, i) => (
                        <div key={i}>
                            {row.label && <dt className="font-semibold text-gold">{row.label}</dt>}
                            <dd className="mt-0.5 leading-snug text-slate-700">{row.value}</dd>
                        </div>
                    ))}
                </dl>
                {product.description && <p className="mt-3 text-sm leading-relaxed text-slate-600">{product.description}</p>}
                <div className="mt-4 hidden flex-wrap items-center gap-5 text-sm font-medium md:flex">
                    <InquireLink
                        about={about}
                        tabIndex={tab}
                        className="flex items-center gap-2 rounded-sm border border-ink px-4 py-2 text-ink transition-colors hover:bg-ink hover:text-white"
                    >
                        <Icon name="whatsapp" className="h-4 w-4" />
                        {c("products.catalogue.inquireLabel")}
                    </InquireLink>
                    {hasDetails && (
                        <Link to={product.path} tabIndex={tab} className="text-gold underline-offset-4 hover:underline">
                            {c("products.catalogue.detailsLabel")}
                        </Link>
                    )}
                </div>
            </div>

            <div className="relative mt-3 flex items-center md:col-span-2 md:mt-2">
                {/* The whole cabin stands out above and below the band, as in a printed catalogue */}
                <div
                    aria-hidden="true"
                    className={`absolute -inset-x-5 bg-gradient-to-b from-[#eceef0] to-[#d9dce0] sm:-inset-x-10 lg:-inset-x-12 ${product.cornerImage ? "inset-y-[15%]" : "inset-y-[8%]"}`}
                />
                {product.cornerImage ? (
                    <div className="relative flex w-full items-center gap-4 lg:pl-[3%]">
                        {zoom(0, "h-72 md:h-[25rem] lg:h-[29rem]")}
                        <div className="flex min-w-0 flex-1 flex-col items-center gap-2 md:flex-row md:items-start md:justify-evenly md:pt-9">
                            {pictures.slice(1).map((picture, i) => (
                                <figure key={picture.label} className="flex min-w-0 flex-col items-center md:block">
                                    {zoom(i + 1, "h-[7.25rem] md:h-60 lg:h-[18rem]")}
                                    <figcaption className="mt-1 inline-block text-xs text-ink md:mt-3 md:border-b md:border-l md:border-gold md:px-2 md:pt-1 md:pb-0.5 md:text-sm">{picture.label}</figcaption>
                                </figure>
                            ))}
                        </div>
                    </div>
                ) : (
                    pictures.length > 0 && <div className="relative flex w-full justify-center">{zoom(0, "max-h-72 md:max-h-[25rem] lg:h-[29rem] lg:max-h-none")}</div>
                )}
            </div>

            <div className="relative order-4 mt-3 flex h-7 items-center justify-end gap-3 border-t-2 border-amber-500 bg-ink pr-1 text-sm text-white md:col-span-2 md:mt-3">
                {c("global.company.name")}
                <span className="flex h-5 min-w-7 items-center justify-center bg-white px-1 text-sm font-semibold text-ink">{two(number)}</span>
            </div>
        </article>
    );
};

const arrow = "flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-ink bg-white text-ink transition-colors hover:bg-ink hover:text-white disabled:pointer-events-none disabled:border-line disabled:text-slate-400";

// Catalogue with one page at a time: arrows on both sides, page numbers below, or swipe
const CatalogueSlider = ({ products }) => {
    const { c } = useContent();
    const track = useRef(null);
    const [index, setIndex] = useState(0);
    const [open, setOpen] = useState(null);
    const count = products.length;

    const goTo = (i) => {
        const el = track.current;
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el?.scrollTo({ left: Math.max(0, Math.min(count - 1, i)) * el.clientWidth, behavior: calm ? "auto" : "smooth" });
    };
    const onKeyDown = (e) => {
        if (e.target !== e.currentTarget || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
        e.preventDefault();
        goTo(index + (e.key === "ArrowRight" ? 1 : -1));
    };
    const previous = (className) => (
        <button type="button" aria-label="Previous page" disabled={index === 0} onClick={() => goTo(index - 1)} className={`${arrow} ${className}`}>
            <Icon name="arrow" className="h-5 w-5 rotate-180" />
        </button>
    );
    const next = (className) => (
        <button type="button" aria-label="Next page" disabled={index === count - 1} onClick={() => goTo(index + 1)} className={`${arrow} ${className}`}>
            <Icon name="arrow" className="h-5 w-5" />
        </button>
    );

    return (
        <div role="region" aria-roledescription="carousel" aria-label={c("home.range.title")}>
            <div className="relative flex items-center gap-6">
                {count > 1 && (
                    <div className="absolute top-4 right-4 z-10 flex items-center gap-2 md:hidden">
                        {previous("h-11! w-11!")}
                        <span className="min-w-12 text-center text-sm text-slate-600 tabular-nums">
                            {two(index + 1)} / {two(count)}
                        </span>
                        {next("h-11! w-11!")}
                    </div>
                )}
                {count > 1 && previous("max-lg:hidden")}
                <div
                    ref={track}
                    tabIndex={0}
                    onKeyDown={onKeyDown}
                    onScroll={(e) => setIndex(Math.min(count - 1, Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth)))}
                    className="flex min-w-0 flex-1 snap-x snap-mandatory overflow-x-auto border border-line [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink [&::-webkit-scrollbar]:hidden"
                >
                    {products.map((product, i) => (
                        <div key={product.path} role="group" aria-label={`${i + 1} / ${count}`} className="w-full shrink-0 snap-start snap-always">
                            <Page product={product} number={i + 1} active={i === index} onOpen={(item, pictures, start) => setOpen({ product: item, pictures, start })} />
                        </div>
                    ))}
                </div>
                {count > 1 && next("max-lg:hidden")}
            </div>

            {count > 1 && (
                <div className="mt-5 hidden items-center justify-between gap-4 md:flex lg:justify-center">
                    {previous("lg:hidden")}
                    <ol className="flex flex-wrap justify-center gap-x-1 gap-y-1">
                        {products.map((product, i) => (
                            <li key={product.path}>
                                <button
                                    type="button"
                                    title={product.name}
                                    aria-label={`Page ${i + 1}: ${product.name}`}
                                    aria-current={i === index ? "true" : undefined}
                                    onClick={() => goTo(i)}
                                    className={`h-8 min-w-8 border-b-2 text-sm tabular-nums transition-colors ${i === index ? "border-amber-500 font-semibold text-ink" : "border-transparent text-slate-500 hover:text-ink"}`}
                                >
                                    {two(i + 1)}
                                </button>
                            </li>
                        ))}
                    </ol>
                    {next("lg:hidden")}
                </div>
            )}

            {open && <Viewer {...open} onClose={() => setOpen(null)} />}
        </div>
    );
};

export default CatalogueSlider;
