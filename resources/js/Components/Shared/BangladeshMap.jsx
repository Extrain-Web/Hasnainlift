import { country, divisions, toXY } from "../../lib/bangladeshMap";
import { num } from "../../lib/content";

// Rings of every division as number pairs, used to find which division an office is in
const shapes = divisions.map((division) => ({
    ...division,
    rings: division.d
        .split("Z")
        .filter(Boolean)
        .map((ring) => ring.slice(1).split("L").map((pair) => pair.split(" ").map(Number))),
}));

const inRing = (ring, [x, y]) => {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [xi, yi] = ring[i];
        const [xj, yj] = ring[j];
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
};

// Interactive map: offices = [{ name, lon, lat, hq }], active = selected index
const BangladeshMap = ({ offices, active, onSelect }) => {
    const pins = offices.map((item) => {
        const point = toXY(num(item.lon), num(item.lat));
        const area = shapes.find((s) => s.rings.some((ring) => inRing(ring, point)));
        return { ...item, x: point[0], y: point[1], area: area?.name };
    });
    const activeArea = pins[active]?.area;
    // The selected pin is drawn last so its label stays on top
    const order = pins.map((_, i) => i).sort((a, b) => (a === active) - (b === active));

    return (
        <svg viewBox="-14 -8 464 634" role="group" aria-label="Map of Bangladesh with our offices" className="mx-auto block h-auto max-h-[640px] w-full">
            <defs>
                <linearGradient id="bd-land" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#1b3a4b" />
                    <stop offset="1" stopColor="#122536" />
                </linearGradient>
                <linearGradient id="bd-active" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#6b7a8d" />
                    <stop offset="1" stopColor="#3b4757" />
                </linearGradient>
            </defs>

            {/* Soft edge around the whole country */}
            <path d={country} fill="none" stroke="#aeb9c6" strokeOpacity="0.14" strokeWidth="9" strokeLinejoin="round" />

            {shapes.map((shape) => {
                const index = pins.findIndex((pin) => pin.area === shape.name);
                const isActive = shape.name === activeArea;
                return (
                    <path
                        key={shape.name}
                        d={shape.d}
                        fill={isActive ? "url(#bd-active)" : "url(#bd-land)"}
                        stroke="#5b7f92"
                        strokeOpacity="0.65"
                        strokeWidth="0.9"
                        strokeLinejoin="round"
                        onClick={index >= 0 ? () => onSelect(index) : undefined}
                        className={index >= 0 ? "cursor-pointer transition-[filter] duration-300 hover:brightness-125" : ""}
                    />
                );
            })}

            <path d={country} fill="none" stroke="#d3dbe4" strokeOpacity="0.8" strokeWidth="1.5" strokeLinejoin="round" pointerEvents="none" />

            {order.map((index) => {
                const { name, hq, x, y } = pins[index];
                const isActive = index === active;
                const color = hq ? "#dcae4c" : isActive ? "#ffffff" : "#d3dbe4";
                return (
                    <g key={index} onClick={() => onSelect(index)} className="cursor-pointer">
                        {/* Larger invisible target, easier to tap on a phone */}
                        <circle cx={x} cy={y} r="24" fill="transparent" />
                        {isActive && <circle cx={x} cy={y} r="13" fill={color} opacity="0.25" className="motion-safe:animate-pulse" />}
                        <path
                            transform={`translate(${x} ${y}) scale(${isActive ? 1.25 : 1})`}
                            d="M0 0C-3-6-9-10-9-17a9 9 0 0 1 18 0C9-10 3-6 0 0Z"
                            fill={color}
                            stroke="#06121d"
                            strokeWidth="1.2"
                        />
                        <circle cx={x} cy={y - (isActive ? 21.3 : 17)} r={isActive ? 4 : 3.2} fill="#06121d" />
                        <text
                            x={x}
                            y={y + 17}
                            textAnchor="middle"
                            fill="#ffffff"
                            stroke="#06121d"
                            strokeWidth="3.5"
                            strokeLinejoin="round"
                            paintOrder="stroke"
                            fontSize={isActive ? 16 : 14}
                            fontWeight={isActive ? 700 : 500}
                        >
                            {name}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
};

export default BangladeshMap;
