import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { useContent } from "../../content/ContentProvider";
import SmartLink from "./SmartLink";
import Logo from "./Logo";
import { headerMenu } from "../../lib/pages";
import { isOn } from "../../lib/content";


const Header = () => {
    const { c } = useContent();
    const navItems = headerMenu(c);
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        onScroll();
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const linkClass = ({ isActive }) =>
        `relative whitespace-nowrap text-[15px] font-normal capitalize tracking-wide transition-colors duration-300 ${
            isActive ? "text-amber-400" : "text-white/85 hover:text-white"
        }`;

    const mobileClass = "rounded-lg px-4 py-3 text-base font-normal capitalize";

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
                scrolled || menuOpen
                    ? "bg-slate-950/85 py-3 shadow-lg shadow-black/20 backdrop-blur-xl"
                    : "bg-gradient-to-b from-black/60 to-transparent py-5"
            }`}
        >
            <div className="mx-auto flex max-w-site items-center justify-between px-5 lg:px-8">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
                    <Logo subtitle />
                </Link>

                {/* Desktop nav */}
                <nav className="hidden items-center gap-6 2xl:gap-8 xl:flex">
                    {navItems.map((item, i) =>
                        item.link.startsWith("/") ? (
                            <NavLink key={`${item.link}-${i}`} to={item.link} end={item.link === "/"} className={linkClass}>
                                {item.label}
                            </NavLink>
                        ) : (
                            <SmartLink key={`${item.link}-${i}`} to={item.link} className={linkClass({ isActive: false })}>
                                {item.label}
                            </SmartLink>
                        )
                    )}
                </nav>

                {/* CTA */}
                <div className="flex items-center gap-3">
                    {isOn(c("global.header.ctaShow")) && (
                    <SmartLink
                        to={c("global.header.ctaLink")}
                        className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/30 transition hover:bg-amber-400 md:flex"
                    >
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.1 9.9a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z" />
                        </svg>
                        {c("global.header.ctaLabel")}
                    </SmartLink>
                    )}

                    {/* Mobile menu button */}
                    <button
                        type="button"
                        aria-label="Toggle menu"
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white xl:hidden"
                    >
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile nav */}
            {menuOpen && (
                <nav className="mx-5 mt-3 flex flex-col gap-1 rounded-2xl border border-white/10 bg-slate-900/95 p-4 xl:hidden">
                    {navItems.map((item, i) =>
                        item.link.startsWith("/") ? (
                            <NavLink
                                key={`${item.link}-${i}`}
                                to={item.link}
                                end={item.link === "/"}
                                onClick={() => setMenuOpen(false)}
                                className={({ isActive }) => `${mobileClass} ${isActive ? "bg-white/10 text-amber-400" : "text-white/85 hover:bg-white/5"}`}
                            >
                                {item.label}
                            </NavLink>
                        ) : (
                            <SmartLink
                                key={`${item.link}-${i}`}
                                to={item.link}
                                onClick={() => setMenuOpen(false)}
                                className={`${mobileClass} text-white/85 hover:bg-white/5`}
                            >
                                {item.label}
                            </SmartLink>
                        )
                    )}
                </nav>
            )}
        </header>
    );
};

export default Header;
