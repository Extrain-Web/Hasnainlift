import { useEffect, useRef, useState } from "react";

// Number that counts up when it scrolls into view
const CountUp = ({ to, decimals = 0, suffix = "", prefix = "" }) => {
    const ref = useRef(null);
    const [value, setValue] = useState(0);

    useEffect(() => {
        let frame;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                observer.disconnect();
                const start = performance.now();
                const tick = (now) => {
                    const progress = Math.min((now - start) / 1600, 1);
                    setValue(to * (1 - Math.pow(1 - progress, 3)));
                    if (progress < 1) frame = requestAnimationFrame(tick);
                };
                frame = requestAnimationFrame(tick);
            },
            { threshold: 0.5 }
        );
        observer.observe(ref.current);
        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [to]);

    return (
        <span ref={ref}>
            {prefix}
            {value.toFixed(decimals)}
            {suffix}
        </span>
    );
};

export default CountUp;
