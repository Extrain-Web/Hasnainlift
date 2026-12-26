import PageHero from "../../Shared/PageHero";
import SectionHeading from "../../Shared/SectionHeading";
import Reveal from "../../Shared/Reveal";
import Icon from "../../Shared/Icon";
import SmartLink from "../../Shared/SmartLink";
import MediaEmbed from "../../Shared/MediaEmbed";
import usePageTitle from "../../../hooks/usePageTitle";
import { arr, isOn } from "../../../lib/content";

// A blank line starts a new paragraph
const paragraphs = (value) =>
    String(value ?? "")
        .split(/\r?\n\s*\r?\n/)
        .map((p) => p.trim())
        .filter(Boolean);

const Paragraphs = ({ text, className = "" }) =>
    paragraphs(text).map((p, i) => (
        <p key={i} className={`mt-4 leading-relaxed whitespace-pre-line text-slate-300 first:mt-0 ${className}`}>
            {p}
        </p>
    ));

const Button = ({ label, link }) =>
    label && String(link ?? "").trim() ? (
        <SmartLink
            to={link}
            className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/30 transition hover:-translate-y-0.5 hover:bg-amber-400"
        >
            {label}
            <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
        </SmartLink>
    ) : null;

const Wrap = ({ index, children }) => (
    <section className={`relative overflow-hidden py-20 lg:py-24 ${index % 2 === 0 ? "bg-slate-950" : "bg-[#0b0f14]"}`}>
        <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">{children}</div>
    </section>
);

const Block = ({ block, index }) => {
    const type = String(block.type ?? "heading-text");
    const heading = String(block.heading ?? "").trim();
    const body = block.body;
    const image = String(block.image ?? "").trim();

    if (type === "image-text") {
        const imageRight = String(block.imagePosition ?? "left") === "right";
        return (
            <Wrap index={index}>
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                    {image && (
                        <Reveal from={imageRight ? "right" : "left"} className={imageRight ? "lg:order-2" : ""}>
                            <div className="overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/50">
                                <img src={image} alt={heading} loading="lazy" className="h-full max-h-[480px] w-full object-cover transition duration-700 hover:scale-105" />
                            </div>
                        </Reveal>
                    )}
                    <Reveal from={imageRight || !image ? "left" : "right"} className={!image ? "lg:col-span-2" : ""}>
                        {heading && <h2 className="text-3xl leading-tight font-semibold text-white sm:text-4xl">{heading}</h2>}
                        <div className={heading ? "mt-5" : ""}>
                            <Paragraphs text={body} />
                        </div>
                        <Button label={block.buttonLabel} link={block.buttonLink} />
                    </Reveal>
                </div>
            </Wrap>
        );
    }

    if (type === "image") {
        if (!image) return null;
        return (
            <Wrap index={index}>
                {heading && <SectionHeading title={heading} subtitle={String(body ?? "").trim()} />}
                <Reveal from="zoom" className={heading ? "mt-12" : ""}>
                    <img src={image} alt={heading} loading="lazy" className="mx-auto max-h-[640px] w-full rounded-3xl border border-white/10 object-cover shadow-2xl shadow-black/50" />
                </Reveal>
            </Wrap>
        );
    }

    if (type === "video") {
        if (!String(block.video ?? "").trim()) return null;
        return (
            <Wrap index={index}>
                {heading && <SectionHeading color="teal" title={heading} subtitle={String(body ?? "").trim()} />}
                <Reveal className={`mx-auto max-w-4xl ${heading ? "mt-12" : ""}`}>
                    <MediaEmbed url={block.video} title={heading || "Video"} autoplay={false} />
                </Reveal>
            </Wrap>
        );
    }

    if (type === "cards") {
        const cards = arr(block.cards).filter((card) => card.title || card.text || card.image);
        return (
            <Wrap index={index}>
                {heading && <SectionHeading color="teal" title={heading} subtitle={String(body ?? "").trim()} />}
                <div className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${heading ? "mt-14" : ""}`}>
                    {cards.map((card, i) => {
                        const inner = (
                            <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-all duration-500 hover:-translate-y-2 hover:border-teal-400/50 hover:shadow-2xl hover:shadow-teal-500/10">
                                {card.image && (
                                    <div className="relative h-52 overflow-hidden">
                                        <img src={card.image} alt={card.title ?? ""} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
                                    </div>
                                )}
                                <div className="flex flex-1 flex-col p-6">
                                    {card.title && <h3 className="text-lg font-semibold text-white transition group-hover:text-teal-300">{card.title}</h3>}
                                    {card.text && <p className="mt-3 text-sm leading-relaxed whitespace-pre-line text-slate-400">{card.text}</p>}
                                    {String(card.link ?? "").trim() && (
                                        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-teal-300 transition group-hover:text-amber-400">
                                            <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                                        </span>
                                    )}
                                </div>
                            </article>
                        );
                        return (
                            <Reveal key={i} delay={(i % 3) * 100} className="h-full">
                                {String(card.link ?? "").trim() ? (
                                    <SmartLink to={card.link} className="block h-full">
                                        {inner}
                                    </SmartLink>
                                ) : (
                                    inner
                                )}
                            </Reveal>
                        );
                    })}
                </div>
            </Wrap>
        );
    }

    if (type === "button-banner") {
        return (
            <Wrap index={index}>
                <Reveal from="zoom">
                    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-teal-600/30 via-slate-900 to-amber-600/25 px-8 py-14 text-center shadow-2xl shadow-black/40 sm:px-14">
                        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-teal-400/20 blur-3xl" />
                        <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
                        {heading && <h2 className="relative text-3xl font-semibold text-white sm:text-4xl">{heading}</h2>}
                        <div className="relative mx-auto mt-4 max-w-2xl">
                            <Paragraphs text={body} />
                        </div>
                        <div className="relative">
                            <Button label={block.buttonLabel} link={block.buttonLink} />
                        </div>
                    </div>
                </Reveal>
            </Wrap>
        );
    }

    // heading-text (default)
    if (!heading && paragraphs(body).length === 0) return null;
    return (
        <Wrap index={index}>
            {heading && <SectionHeading title={heading} />}
            <Reveal className={`mx-auto max-w-3xl text-center ${heading ? "mt-10" : ""}`}>
                <Paragraphs text={body} className="text-base sm:text-lg" />
                <Button label={block.buttonLabel} link={block.buttonLink} />
            </Reveal>
        </Wrap>
    );
};

// A page created by the admin (Custom Pages). `page` comes from lib/pages customPages().
const CustomPage = ({ page }) => {
    const title = String(page.title ?? "").trim();
    usePageTitle(String(page.seoTitle ?? "").trim() || title, String(page.seoDescription ?? "").trim() || String(page.subtitle ?? "").trim());
    const blocks = arr(page.blocks).filter((block) => isOn(block.show));

    return (
        <div className="bg-slate-950">
            <PageHero
                eyebrow={page.eyebrow}
                title={title}
                subtitle={page.subtitle}
                image={page.heroImage}
                crumb={title}
            />
            {blocks.map((block, index) => (
                <Block key={index} block={block} index={index} />
            ))}
        </div>
    );
};

export default CustomPage;
