// Read-only star row, e.g. <Stars value={4} />
const Stars = ({ value = 0, className = "h-4 w-4" }) => (
    <span role="img" aria-label={`${value} out of 5 stars`} className="inline-flex gap-0.5">
        {[1, 2, 3, 4, 5].map((n) => (
            <svg key={n} viewBox="0 0 24 24" aria-hidden="true" className={`${className} ${n <= Math.round(value) ? "text-amber-400" : "text-white/15"}`} fill="currentColor">
                <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2 2 9.3l6.9-1z" />
            </svg>
        ))}
    </span>
);

export default Stars;
