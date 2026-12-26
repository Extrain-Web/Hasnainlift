import { useEffect, useState } from "react";
import PageHero from "../../Shared/PageHero";
import CTABanner from "../../Shared/CTABanner";
import Reveal from "../../Shared/Reveal";
import Icon from "../../Shared/Icon";
import usePageTitle from "../../../hooks/usePageTitle";
import { useContent } from "../../../content/ContentProvider";
import { arr, formatDate, isOn } from "../../../lib/content";
import Logo from "../../Shared/Logo";
import MediaEmbed from "../../Shared/MediaEmbed";

const Media = () => {
    const { c } = useContent();
    usePageTitle(c("media.seo.title"), c("media.seo.description"));
    // A tab is hidden when its section (Photo Gallery, Video Gallery, ...) is switched off
    const tabs = [
        { key: "Photo", label: c("media.tabs.photo"), on: isOn(c("media.photos.show")) },
        { key: "Video", label: c("media.tabs.video"), on: isOn(c("media.videos.show")) },
        { key: "Brochure", label: c("media.tabs.catalogue"), on: isOn(c("media.catalogues.show")) },
        { key: "News", label: c("media.tabs.news"), on: isOn(c("media.news.show")) },
    ].filter((t) => t.on);
    const [chosenTab, setTab] = useState("Photo");
    const tab = tabs.some((t) => t.key === chosenTab) ? chosenTab : tabs[0]?.key;
    const [lightbox, setLightbox] = useState(null);

    // Every tab reads its own list; each item is normalised to { title, image, date, ... }
    const lists = {
        Photo: arr(c("media.photos.items")),
        Video: arr(c("media.videos.items")),
        Brochure: arr(c("media.catalogues.items")),
        News: arr(c("media.news.items")),
    };
    const items = lists[tab] ?? [];

    useEffect(() => {
        if (!lightbox) return;
        const onKey = (e) => e.key === "Escape" && setLightbox(null);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [lightbox]);

    return (
        <div className={`bg-slate-950 ${isOn(c("media.hero.show")) ? "" : "pt-24"}`}>
            {isOn(c("media.hero.show")) && (
                <PageHero
                    eyebrow={c("media.hero.eyebrow")}
                    title={c("media.hero.title")}
                    highlight={c("media.hero.highlight")}
                    subtitle={c("media.hero.subtitle")}
                    image={c("media.hero.image")}
                    crumb={c("media.hero.crumb")}
                />
            )}

{isOn(c("media.tabs.show")) && (
            <section className="py-20">
                <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                    <div role="tablist" className="flex flex-wrap justify-center gap-3">
                        {tabs.map((t) => (
                            <button
                                key={t.key}
                                type="button"
                                role="tab"
                                aria-selected={tab === t.key}
                                onClick={() => setTab(t.key)}
                                className={`rounded-full border px-6 py-2.5 text-sm font-semibold transition ${
                                    tab === t.key
                                        ? "border-amber-400 bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30"
                                        : "border-white/15 bg-white/5 text-slate-300 hover:border-white/40 hover:text-white"
                                }`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>

                    {items.length === 0 ? (
                        <p className="mt-16 text-center text-slate-400">{c("media.tabs.emptyText")}</p>
                    ) : (
                        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {items.map((item, index) => (
                                <Reveal key={index} delay={(index % 3) * 100} className="h-full">
                                    <article className="group h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-all duration-500 hover:-translate-y-2 hover:border-amber-400/50">
                                        <div className="relative h-56 overflow-hidden">
                                            <img
                                                src={(tab === "Video" ? item.thumbnail : item.image) || undefined}
                                                alt={item.title ?? ""}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                                            />
                                            {tab === "Video" && (
                                                <button
                                                    type="button"
                                                    aria-label={item.title ?? "Play video"}
                                                    onClick={() => setLightbox({ ...item, kind: "video" })}
                                                    className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/40"
                                                >
                                                    <Icon name="youtube" className="h-12 w-12 text-white" />
                                                </button>
                                            )}
                                        </div>
                                        {tab === "Brochure" && isOn(c("media.catalogues.logo")) && (
                                            <div className="border-b border-white/10 bg-slate-900 px-6 py-3">
                                                <Logo small full />
                                            </div>
                                        )}
                                        <div className="flex items-center justify-between gap-4 p-6">
                                            <div>
                                                <h3 className="font-semibold text-white">{item.title ?? ""}</h3>
                                                <p className="mt-1 text-xs text-slate-500">{formatDate(item.date)}</p>
                                                {tab === "News" && item.summary && (
                                                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.summary}</p>
                                                )}
                                            </div>
                                            {tab === "Photo" && (
                                                <button
                                                    type="button"
                                                    onClick={() => setLightbox({ ...item, kind: "photo" })}
                                                    className="shrink-0 rounded-lg border border-white/20 px-4 py-2 text-xs font-bold tracking-wider text-white uppercase transition hover:border-teal-400 hover:text-teal-300"
                                                >
                                                    {c("media.tabs.viewLabel")}
                                                </button>
                                            )}
                                            {tab === "Brochure" && item.file && (
                                                <a
                                                    href={item.file}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold tracking-wider text-slate-950 uppercase transition hover:bg-amber-400"
                                                >
                                                    {c("media.tabs.downloadLabel")}
                                                </a>
                                            )}
                                            {tab === "News" && item.link && (
                                                <a
                                                    href={item.link}
                                                    className="shrink-0 rounded-lg border border-white/20 px-4 py-2 text-xs font-bold tracking-wider text-white uppercase transition hover:border-teal-400 hover:text-teal-300"
                                                >
                                                    {c("media.tabs.readMoreLabel")}
                                                </a>
                                            )}
                                        </div>
                                    </article>
                                </Reveal>
                            ))}
                        </div>
                    )}
                </div>
            </section>
            )}

            {lightbox && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={lightbox.title ?? ""}
                    onClick={() => setLightbox(null)}
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
                >
                    <button
                        type="button"
                        aria-label="Close"
                        className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white"
                    >
                        <Icon name="x" className="h-5 w-5" />
                    </button>
                    {lightbox.kind === "video" ? (
                        <div onClick={(e) => e.stopPropagation()} className="w-full max-w-5xl">
                            <MediaEmbed url={lightbox.url} title={lightbox.title} poster={lightbox.thumbnail} />
                        </div>
                    ) : (
                        <img
                            src={String(lightbox.image ?? "").replace("w=800", "w=1600")}
                            alt={lightbox.title ?? ""}
                            onClick={(e) => e.stopPropagation()}
                            className="max-h-[88vh] max-w-full rounded-2xl object-contain"
                        />
                    )}
                </div>
            )}

            {isOn(c("media.cta.show")) && <CTABanner title={c("media.cta.title")} text={c("media.cta.text")} />}
        </div>
    );
};

export default Media;
