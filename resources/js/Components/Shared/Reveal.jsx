import { useEffect, useRef, useState } from "react";

// Wrap anything with <Reveal> to animate it in when it scrolls into view.
// from: "up" | "down" | "left" | "right" | "zoom"   delay: milliseconds
const hiddenStyles = {
    up: "translate-y-10",
    down: "-translate-y-10",
    left: "-translate-x-10",
    right: "translate-x-10",
    zoom: "scale-90",
};

const Reveal = ({ children, from = "up", delay = 0, className = "" }) => {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );
        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`transition-all duration-700 ease-out ${
                visible ? "translate-x-0 translate-y-0 scale-100 opacity-100" : `opacity-0 ${hiddenStyles[from]}`
            } ${className}`}
        >
            {children}
        </div>
    );
};

export default Reveal;
