import { Link } from "react-router";
import Reveal from "./Reveal";
import Icon from "./Icon";
import SmartLink from "./SmartLink";
import Logo from "./Logo";
import { useContent } from "../../content/ContentProvider";
import { footerLinks, socialLinks } from "../../lib/pages";


const Footer = () => {
    const { c } = useContent();
    const year = new Date().getFullYear();
    const name = c("global.company.name");
    const navigation = footerLinks(c);
    const contacts = [
        { icon: "phone", text: c("global.contact.phone"), href: c("global.contact.phoneLink") },
        { icon: "mail", text: c("global.contact.email"), href: `mailto:${c("global.contact.email")}` },
        { icon: "pin", text: c("global.contact.address") },
    ].filter((item) => item.text);
    const socials = socialLinks(c).map((item) => ({ label: item.name, icon: item.icon, href: item.url }));
    const developer = c("global.footer.developerName");

    return (
        <footer className="border-t border-white/10 bg-slate-950">
            <div className="relative mx-auto w-full max-w-site px-5 pt-20 pb-8 sm:px-10 lg:px-16 xl:px-24">
                <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr_1fr]">
                    {/* Brand */}
                    <Reveal>
                        <Link to="/" className="flex items-center gap-3">
                            <Logo full />
                        </Link>
                        {c("global.company.tagline") && <p className="mt-5 max-w-xs text-slate-400">{c("global.company.tagline")}</p>}
                        <p className="mt-4 max-w-xs text-sm text-slate-400">{c("global.footer.description")}</p>
                    </Reveal>

                    {/* Navigation */}
                    <Reveal delay={100}>
                        <h4 className="font-classic text-lg font-semibold text-white">{c("global.footer.navTitle")}</h4>
                        <ul className="mt-6 space-y-3">
                            {navigation.map((item) => (
                                <li key={`${item.label}-${item.link}`}>
                                    <SmartLink
                                        to={item.link}
                                        className="group inline-flex items-center gap-2 text-slate-300 transition hover:text-white"
                                    >
                                        {item.label}
                                    </SmartLink>
                                </li>
                            ))}
                        </ul>
                    </Reveal>

                    {/* Connect */}
                    <Reveal delay={200}>
                        <h4 className="font-classic text-lg font-semibold text-white">{c("global.footer.connectTitle")}</h4>
                        <ul className="mt-6 space-y-4">
                            {contacts.map((item) => {
                                const content = (
                                    <>
                                        <Icon name={item.icon} className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                                        <span>{item.text}</span>
                                    </>
                                );
                                return (
                                    <li key={item.text}>
                                        {item.href ? (
                                            <a href={item.href} className="flex items-start gap-3 text-slate-300 transition hover:text-white">
                                                {content}
                                            </a>
                                        ) : (
                                            <p className="flex items-start gap-3 text-slate-300">{content}</p>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </Reveal>

                    {/* Social */}
                    <Reveal delay={300}>
                        <h4 className="font-classic text-lg font-semibold text-white">{c("global.footer.socialTitle")}</h4>
                        <div className="mt-6 flex flex-wrap gap-3">
                            {socials.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={item.label}
                                    className="flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 text-slate-300 transition-colors hover:border-amber-400 hover:text-amber-400"
                                >
                                    <Icon name={item.icon} className="h-4 w-4" />
                                </a>
                            ))}
                        </div>
                    </Reveal>
                </div>

                {/* Bottom bar */}
                <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-slate-400 sm:flex-row">
                    <p>
                        © {year} {name}. {c("global.footer.copyright")}
                        {developer && (
                            <>
                                <span className="mx-3 text-white/20">|</span>
                                {c("global.footer.developedBy")}{" "}
                                {c("global.footer.developerLink") ? (
                                    <a href={c("global.footer.developerLink")} target="_blank" rel="noreferrer" className="font-semibold text-amber-500">
                                        {developer}
                                    </a>
                                ) : (
                                    <span className="font-semibold text-amber-500">{developer}</span>
                                )}
                            </>
                        )}
                    </p>
                    <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        className="group flex items-center gap-3 text-slate-400 transition hover:text-white"
                    >
                        {c("global.footer.topLabel")}
                        <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/20 transition-colors group-hover:border-amber-400 group-hover:text-amber-400">
                            <Icon name="up" />
                        </span>
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
