import PageHero from "../../Shared/PageHero";
import CTABanner from "../../Shared/CTABanner";
import SectionHeading from "../../Shared/SectionHeading";
import Icon from "../../Shared/Icon";
import { useContent } from "../../../content/ContentProvider";
import { arr, isOn, lines } from "../../../lib/content";
import usePageTitle from "../../../hooks/usePageTitle";

const cells = (line) => String(line ?? "").split("|").map((cell) => cell.trim());

const Drawings = () => {
    const { c } = useContent();
    usePageTitle(c("drawings.seo.title"), c("drawings.seo.description"));
    const items = arr(c("drawings.items")).filter((item) => isOn(item.show));

    return (
        <div className={`bg-slate-950 ${isOn(c("drawings.hero.show")) ? "" : "pt-24"}`}>
            {isOn(c("drawings.hero.show")) && (
                <PageHero
                    eyebrow={c("drawings.hero.eyebrow")}
                    title={c("drawings.hero.title")}
                    highlight={c("drawings.hero.highlight")}
                    subtitle={c("drawings.hero.subtitle")}
                    image={c("drawings.hero.image")}
                    crumb={c("drawings.hero.crumb")}
                />
            )}

            {isOn(c("drawings.list.show")) && (
                <section className="py-20 lg:py-24">
                    <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                        <SectionHeading title={c("drawings.list.title")} subtitle={c("drawings.list.subtitle")} />

                        <div className="mt-14 space-y-16">
                            {items.map((item, index) => {
                                const columns = item.columns ? cells(item.columns) : [];
                                const rows = lines(item.rows).map(cells);
                                return (
                                    <article key={index} className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-8 lg:p-10">
                                        <div className="flex flex-wrap items-start justify-between gap-5">
                                            <div className="min-w-0 max-w-2xl">
                                                {item.code && <span className="rounded-lg bg-amber-500 px-3 py-1.5 text-sm font-bold tracking-wider text-slate-950">{item.code}</span>}
                                                <h3 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">{item.title ?? ""}</h3>
                                                {item.text && <p className="mt-3 leading-relaxed text-slate-300">{item.text}</p>}
                                            </div>
                                            {item.file && (
                                                <a href={item.file} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-400">
                                                    <Icon name="down" className="h-4 w-4" /> {c("drawings.list.downloadLabel")}
                                                </a>
                                            )}
                                        </div>

                                        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                            {arr(item.figures).filter((f) => f.image).map((figure, i) => (
                                                <a key={i} href={figure.image} target="_blank" rel="noreferrer" className="group block overflow-hidden rounded-2xl border border-white/10 bg-white transition hover:border-amber-400">
                                                    <img src={figure.image} alt={figure.title ?? ""} loading="lazy" className="h-[420px] w-full object-contain p-4" />
                                                    <span className="flex items-center justify-between gap-3 bg-slate-900 px-5 py-4 text-sm">
                                                        <span className="font-semibold text-white">{figure.title ?? ""}</span>
                                                        <span className="text-amber-400 group-hover:underline">{c("drawings.list.openLabel")}</span>
                                                    </span>
                                                </a>
                                            ))}
                                        </div>

                                        {rows.length > 0 && (
                                            <>
                                                <h4 className="mt-10 text-lg font-semibold text-white">{c("drawings.list.tableTitle")}</h4>
                                                <div tabIndex={0} role="region" aria-label={`${item.title ?? ""} ${c("drawings.list.tableTitle")}`} className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
                                                    <table className="w-full min-w-[900px] text-center text-sm whitespace-nowrap">
                                                        <thead className="bg-amber-500 text-slate-950">
                                                            <tr>{columns.map((name, i) => <th key={i} scope="col" className="px-4 py-3 font-semibold">{name}</th>)}</tr>
                                                        </thead>
                                                        <tbody className="text-slate-200">
                                                            {rows.map((row, r) => (
                                                                <tr key={r} className="border-t border-white/10 even:bg-white/[0.04] hover:bg-white/10">
                                                                    {row.map((cell, i) => <td key={i} className="px-4 py-2.5">{cell}</td>)}
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                                {c("drawings.list.note") && <p className="mt-4 text-sm text-slate-400">{c("drawings.list.note")}</p>}
                                            </>
                                        )}
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            {isOn(c("drawings.cta.show")) && <CTABanner title={c("drawings.cta.title")} text={c("drawings.cta.text")} />}
        </div>
    );
};

export default Drawings;
