import Reveal from "../../../Shared/Reveal";
import Icon from "../../../Shared/Icon";
import { useContent } from "../../../../content/ContentProvider";
import { arr, isYes, isOn } from "../../../../lib/content";


const ContactCards = () => {
    const { c } = useContent();
    const cards = arr(c("contact.cards.items")).map((card) => ({ ...card, urgent: isYes(card.urgent), link: card.link ?? "" }));
    if (!isOn(c("contact.cards.show"))) return null;
    return (
        <section className="relative z-10 -mt-16 bg-transparent pb-10">
            <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {cards.map((card, index) => (
                        <Reveal key={index} delay={index * 100} className="h-full">
                            <a
                                href={card.link || undefined}
                                target={card.link.startsWith("http") ? "_blank" : undefined}
                                rel="noreferrer"
                                className={`group flex h-full flex-col rounded-3xl border bg-slate-900/90 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 ${
                                    card.urgent ? "border-red-500/30 hover:border-red-400/70" : "border-white/10 hover:border-teal-400/50"
                                }`}
                            >
                                <span
                                    className={`flex h-12 w-12 items-center justify-center rounded-xl ring-1 transition duration-300 group-hover:scale-110 ${
                                        card.urgent
                                            ? "bg-red-500/10 text-red-400 ring-red-400/30"
                                            : "bg-teal-500/10 text-teal-300 ring-teal-400/20 group-hover:bg-teal-500 group-hover:text-white"
                                    }`}
                                >
                                    <Icon name={card.icon} className="h-6 w-6" />
                                    {card.urgent && <span className="absolute h-12 w-12 animate-ping rounded-xl bg-red-500/10" />}
                                </span>
                                <h3 className="mt-5 text-lg font-semibold text-white">{card.title ?? ""}</h3>
                                <p className="mt-1 font-medium break-words text-slate-200">{card.value ?? ""}</p>
                                <p className="mt-1 text-sm text-slate-500">{card.note ?? ""}</p>
                                <span
                                    className={`mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold transition ${
                                        card.urgent ? "text-red-400" : "text-amber-400"
                                    }`}
                                >
                                    {card.action ?? ""}
                                    <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                                </span>
                            </a>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ContactCards;
