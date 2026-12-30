import Reveal from "./Reveal";

// Centred section heading of the light, classic pages
const ClassicHeading = ({ eyebrow, title, subtitle }) => (
    <Reveal className="mx-auto max-w-2xl text-center">
        {eyebrow && <p className="mb-3 text-sm font-medium text-gold">{eyebrow}</p>}
        <h2 className="font-classic text-3xl leading-tight font-semibold text-balance text-ink sm:text-4xl">{title}</h2>
        {subtitle && <p className="mt-4 text-base leading-relaxed text-slate-600">{subtitle}</p>}
    </Reveal>
);

export default ClassicHeading;
