import Reveal from "./Reveal";

// Centered section title used by every Home section
const SectionHeading = ({ title, subtitle, color = "amber" }) => {
    const titleColor =
        color === "teal"
            ? "from-teal-300 via-teal-400 to-amber-300"
            : color === "white"
              ? "from-white to-slate-300"
              : "from-amber-300 via-amber-400 to-orange-500";

    return (
        <Reveal className="mx-auto max-w-3xl text-center">
            <h2
                className={`bg-gradient-to-r ${titleColor} bg-clip-text text-3xl font-semibold tracking-[0.06em] text-transparent uppercase sm:text-4xl lg:text-[2.6rem]`}
            >
                {title}
            </h2>
            <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-teal-400 to-amber-400" />
            {subtitle && <p className="mt-4 text-base text-slate-400 sm:text-lg">{subtitle}</p>}
        </Reveal>
    );
};

export default SectionHeading;
