import { useEffect, useState } from "react";

// Right-side elevator style floor bar.
// Each floor scrolls to the section with the matching id on the same page.
// floors = [{ id, label, name }] built from the visible home sections.
const FloorNav = ({ floors }) => {
    const [active, setActive] = useState("");

    // Highlight the floor whose section is currently in view
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            },
            // Active = the section crossing the middle of the screen (works for tall sections too)
            { rootMargin: "-50% 0px -50% 0px" }
        );

        floors.forEach((floor) => {
            const section = document.getElementById(floor.id);
            if (section) observer.observe(section);
        });

        return () => observer.disconnect();
    }, [floors]);

    if (floors.length === 0) return null;

    const goTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    // Falls back to the first floor until a section is in view (or when the active one was hidden)
    const activeIndex = Math.max(
        floors.findIndex((floor) => floor.id === active),
        0
    );
    const activeId = floors[activeIndex].id;
    // Up = previous section (towards G), Down = next section (towards the last floor)
    const goUp = () => activeIndex > 0 && goTo(floors[activeIndex - 1].id);
    const goDown = () => activeIndex < floors.length - 1 && goTo(floors[activeIndex + 1].id);

    return (
        <aside className="fixed top-1/2 right-3 z-40 hidden -translate-y-1/2 md:block lg:right-5">
            <div className="flex flex-col items-center gap-2 rounded-full border border-white/10 bg-slate-950/70 px-2 py-3 shadow-2xl shadow-black/40 backdrop-blur-xl">
                {/* Current floor display */}
                <div className="mb-1 flex h-9 w-9 items-center justify-center rounded-lg border border-red-500/40 bg-black font-mono text-sm font-bold text-red-500 shadow-[inset_0_0_10px_rgba(239,68,68,0.35)]">
                    {floors[activeIndex].label}
                </div>

                <button
                    type="button"
                    aria-label="Go up one floor"
                    onClick={goUp}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
                >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 15l6-6 6 6" />
                    </svg>
                </button>

                {floors.map((floor) => {
                    const isActive = floor.id === activeId;
                    return (
                        <div key={floor.id} className="group relative">
                            <button
                                type="button"
                                aria-label={`Go to ${floor.name}`}
                                onClick={() => goTo(floor.id)}
                                className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm font-bold transition-all duration-300 ${
                                    isActive
                                        ? "scale-110 border-amber-300 bg-amber-500 text-slate-950 shadow-[0_0_18px_rgba(220,174,76,0.7)]"
                                        : "border-white/20 bg-white/5 text-white/80 hover:border-white/50 hover:text-white"
                                }`}
                            >
                                {floor.label}
                            </button>

                            {/* Tooltip */}
                            <span className="pointer-events-none absolute top-1/2 right-12 -translate-y-1/2 rounded-md bg-slate-900/95 px-3 py-1 text-xs font-semibold whitespace-nowrap text-white opacity-0 transition group-hover:opacity-100">
                                {floor.name}
                            </span>
                        </div>
                    );
                })}

                <button
                    type="button"
                    aria-label="Go down one floor"
                    onClick={goDown}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
                >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 9l6 6 6-6" />
                    </svg>
                </button>
            </div>
        </aside>
    );
};

export default FloorNav;
