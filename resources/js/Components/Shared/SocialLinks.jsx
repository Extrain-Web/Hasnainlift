import Icon from "./Icon";

// Brand colours, so each network is recognised at a glance
const brands = {
    facebook: "bg-[#1877F2]",
    youtube: "bg-[#FF0000]",
    linkedin: "bg-[#0A66C2]",
    whatsapp: "bg-[#1FAF54]",
    instagram: "bg-[linear-gradient(45deg,#F58529_5%,#DD2A7B_50%,#8134AF_78%,#515BD4)]",
    tiktok: "bg-black",
    twitterx: "bg-black",
    telegram: "bg-[#229ED9]",
    pinterest: "bg-[#BD081C]",
};

// Solid marks read better than outlines on a coloured button; the rest use the shared icon set
const solid = {
    facebook: <path d="M14 22v-8.5h2.9l.5-3.6H14V7.7c0-1.050.4-1.750 1.900-1.750h1.700V2.700C17.200 2.650 16.200 2.500 15 2.500c-2.700 0-4.500 1.600-4.500 4.700v2.700h-3v3.600h3V22z" />,
    youtube: <path fillRule="evenodd" d="M22.500 7.200a2.700 2.700 0 00-1.900-1.950C18.900 4.800 12 4.800 12 4.800s-6.900 0-8.600.45A2.700 2.700 0 001.500 7.200 28 28 0 001 12c0 1.650.2 3.300.5 4.800a2.700 2.700 0 001.900 1.950c1.700.45 8.600.45 8.600.45s6.900 0 8.600-.45a2.700 2.700 0 001.900-1.950c.3-1.500.5-3.150.5-4.800s-.2-3.300-.5-4.800zM9.800 15.200V8.800l5.500 3.200z" />,
    linkedin: <path d="M3.500 9h4v12h-4zM5.500 3a2.300 2.300 0 110 4.600 2.300 2.300 0 010-4.600zM10 9h3.800v1.700c.6-1 1.900-2 3.900-2 3.500 0 4.300 2.200 4.300 5.300v7h-4v-6.300c0-1.500-.2-2.900-1.900-2.900S14 13.200 14 14.700V21h-4z" />,
};

// Row of social buttons. A network whose address is still "#" is shown but cannot be clicked.
const SocialLinks = ({ items }) => (
    <ul className="flex flex-wrap gap-3">
        {items.map((item) => {
            const look = `flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg shadow-black/30 ring-1 ring-white/20 transition duration-300 ${brands[item.icon] ?? "bg-slate-700"}`;
            const mark = solid[item.icon] ? (
                <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor" aria-hidden="true">
                    {solid[item.icon]}
                </svg>
            ) : (
                <Icon name={item.icon} className="h-[22px] w-[22px]" />
            );
            return (
                <li key={`${item.icon}-${item.url}-${item.name}`}>
                    {item.url === "#" ? (
                        <span role="img" aria-label={item.name} title={item.name} className={look}>
                            {mark}
                        </span>
                    ) : (
                        <a
                            href={item.url}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={item.name}
                            title={item.name}
                            className={`${look} hover:-translate-y-1 hover:ring-2 hover:ring-amber-400 focus-visible:ring-2 focus-visible:ring-amber-400`}
                        >
                            {mark}
                        </a>
                    )}
                </li>
            );
        })}
    </ul>
);

export default SocialLinks;
