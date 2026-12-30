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

    return (
        <nav aria-label="Page sections" className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 border border-line bg-white 2xl:block">
            {floors.map((floor) => {
                const isActive = floor.id === activeId;
                return (
                    <div key={floor.id} className="group relative border-b border-line last:border-b-0">
                        <button
                            type="button"
                            aria-label={`Go to ${floor.name}`}
                            aria-current={isActive ? "true" : undefined}
                            onClick={() => goTo(floor.id)}
                            className={`flex h-10 w-10 items-center justify-center text-sm font-medium transition-colors ${isActive ? "bg-ink text-white" : "text-slate-600 hover:bg-paper hover:text-ink"}`}
                        >
                            {floor.label}
                        </button>
                        <span className="pointer-events-none absolute top-1/2 right-12 -translate-y-1/2 bg-ink px-3 py-1.5 text-sm whitespace-nowrap text-white opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100">
                            {floor.name}
                        </span>
                    </div>
                );
            })}
        </nav>
    );
};

export default FloorNav;
