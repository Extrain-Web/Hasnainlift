import { useEffect, useState } from "react";
import api from "../../../../lib/api";
import Reveal from "../../../Shared/Reveal";
import SectionHeading from "../../../Shared/SectionHeading";
import Stars from "../../../Shared/Stars";
import { useContent } from "../../../../content/ContentProvider";
import { formatDate, isOn } from "../../../../lib/content";

const PAGE = 6;
const inputClass =
    "w-full rounded-xl border border-white/15 bg-slate-950/60 px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-teal-400 focus:outline-none";

const ReviewForm = ({ onDone }) => {
    const { c } = useContent();
    const [rating, setRating] = useState(0);
    const [state, setState] = useState({ busy: false, error: "" });

    const submit = async (e) => {
        e.preventDefault();
        if (!rating) return setState({ busy: false, error: c("home.reviews.ratingError") });
        setState({ busy: true, error: "" });
        try {
            await api("/api/reviews", { method: "POST", body: { ...Object.fromEntries(new FormData(e.currentTarget)), rating } });
            onDone();
        } catch (err) {
            setState({ busy: false, error: err.message });
        }
    };

    return (
        <form onSubmit={submit} className="mx-auto mt-8 max-w-xl space-y-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6 text-left sm:p-8">
            <fieldset>
                <legend className="text-sm font-medium text-slate-200">{c("home.reviews.ratingLabel")}</legend>
                <div className="mt-1 -ml-2 flex">
                    {[1, 2, 3, 4, 5].map((n) => (
                        <label key={n} className="cursor-pointer rounded-lg p-2 has-focus-visible:ring-2 has-focus-visible:ring-teal-400">
                            <input type="radio" name="stars" value={n} checked={rating === n} onChange={() => { setRating(n); setState({ busy: false, error: "" }); }} className="sr-only" />
                            <span className="sr-only">{n}</span>
                            <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={`h-8 w-8 transition ${n <= rating ? "text-amber-400" : "text-white/20"}`}>
                                <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2 2 9.3l6.9-1z" />
                            </svg>
                        </label>
                    ))}
                </div>
            </fieldset>
            <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-200">
                    {c("home.reviews.nameLabel")}
                    <input name="name" required maxLength={120} autoComplete="name" className={`${inputClass} mt-1.5`} />
                </label>
                <label className="block text-sm font-medium text-slate-200">
                    {c("home.reviews.companyLabel")}
                    <input name="company" maxLength={190} autoComplete="organization" className={`${inputClass} mt-1.5`} />
                </label>
            </div>
            <label className="block text-sm font-medium text-slate-200">
                {c("home.reviews.messageLabel")}
                <textarea name="message" required minLength={5} maxLength={1000} rows={4} className={`${inputClass} mt-1.5`} />
            </label>
            {/* Trap for spam bots; people never see it */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
            {state.error && (
                <p role="alert" className="text-sm text-red-300">
                    {state.error}
                </p>
            )}
            <button type="submit" disabled={state.busy} className="w-full rounded-xl bg-amber-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-400 disabled:opacity-60">
                {c("home.reviews.submitLabel")}
            </button>
        </form>
    );
};

// Customer ratings and reviews. Visitors send them; only reviews approved in the admin are shown.
const Reviews = () => {
    const { c } = useContent();
    const on = isOn(c("home.reviews.show"));
    const [data, setData] = useState({ count: 0, average: 0, items: [] });
    const [shown, setShown] = useState(PAGE);
    const [mode, setMode] = useState("closed"); // closed | form | sent

    useEffect(() => {
        if (!on) return;
        let active = true;
        api("/api/reviews")
            .then((result) => active && setData(result))
            .catch(() => {}); // the section still works as a form when the list cannot load
        return () => {
            active = false;
        };
    }, [on]);

    if (!on) return null;

    return (
        <section className="relative border-t border-white/5 bg-slate-950 py-20 lg:py-24">
            <div className="mx-auto w-full max-w-site px-5 sm:px-10 lg:px-16 xl:px-24">
                <SectionHeading title={c("home.reviews.title")} subtitle={c("home.reviews.subtitle")} />

                {data.count > 0 && (
                    <>
                        <p className="mt-6 flex flex-wrap items-center justify-center gap-3 text-slate-300">
                            <span className="text-3xl font-semibold text-white">{Number(data.average).toFixed(1)}</span>
                            <Stars value={data.average} className="h-6 w-6" />
                            <span className="text-sm">({data.count})</span>
                        </p>
                        <div className="mt-10 flex flex-wrap justify-center gap-6">
                            {data.items.slice(0, shown).map((review, index) => (
                                <Reveal key={review.id} delay={(index % 3) * 80} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                                    <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                                        <Stars value={review.rating} />
                                        <p className="mt-4 flex-1 leading-relaxed break-words whitespace-pre-line text-slate-300">{review.message}</p>
                                        <p className="mt-5 font-semibold break-words text-white">{review.name}</p>
                                        <p className="text-sm text-slate-500">{[review.company, formatDate(review.created_at)].filter(Boolean).join(", ")}</p>
                                    </article>
                                </Reveal>
                            ))}
                        </div>
                        {data.items.length > shown && (
                            <div className="mt-8 text-center">
                                <button type="button" onClick={() => setShown((n) => n + PAGE)} className="px-4 py-3 font-semibold text-teal-300 hover:text-white">
                                    {c("home.reviews.moreLabel")}
                                </button>
                            </div>
                        )}
                    </>
                )}

                <div className="mt-10 text-center">
                    {mode === "closed" && (
                        <button
                            type="button"
                            onClick={() => setMode("form")}
                            className="rounded-xl border border-amber-500 px-7 py-3 font-semibold text-amber-400 transition hover:bg-amber-500 hover:text-slate-950"
                        >
                            {c("home.reviews.writeLabel")}
                        </button>
                    )}
                    {mode === "form" && <ReviewForm onDone={() => setMode("sent")} />}
                    {mode === "sent" && (
                        <p role="status" className="text-lg text-teal-300">
                            {c("home.reviews.thanks")}
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Reviews;
