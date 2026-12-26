import Reveal from "./Reveal";
import Icon from "./Icon";
import SmartLink from "./SmartLink";
import { useContent } from "../../content/ContentProvider";

// Call-to-action strip used at the bottom of inner pages
const CTABanner = ({ title, text }) => {
    const { c } = useContent();
    return (
        <section className="bg-slate-950 py-20">
            <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <Reveal from="zoom">
                    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-teal-600/30 via-slate-900 to-amber-600/25 px-8 py-14 text-center shadow-2xl shadow-black/40 sm:px-14">
                        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-teal-400/20 blur-3xl" />
                        <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />

                        <h2 className="relative text-3xl font-semibold text-white sm:text-4xl">{title || c("global.cta.title")}</h2>
                        <p className="relative mx-auto mt-4 max-w-2xl text-slate-300">{text || c("global.cta.text")}</p>

                        <div className="relative mt-8 flex flex-wrap justify-center gap-4">
                            <SmartLink
                                to={c("global.cta.primaryLink")}
                                className="group inline-flex items-center gap-2 rounded-xl bg-amber-500 px-7 py-4 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/30 transition hover:-translate-y-0.5 hover:bg-amber-400"
                            >
                                {c("global.cta.primaryLabel")}
                                <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                            </SmartLink>
                            <a
                                href={c("global.contact.phoneLink")}
                                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-teal-400 hover:text-teal-300"
                            >
                                <Icon name="phone" className="h-4 w-4" />
                                {c("global.contact.phone")}
                            </a>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default CTABanner;
