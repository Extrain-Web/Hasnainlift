import { Link } from "react-router";
import { useContent } from "../../../content/ContentProvider";
import usePageTitle from "../../../hooks/usePageTitle";

const NotFound = () => {
    const { c } = useContent();
    usePageTitle("Page not found");
    return (
        <section className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-5 text-center">
            <p className="font-heading text-7xl font-black text-amber-400">404</p>
            <h1 className="mt-4 text-3xl font-semibold text-white">{c("global.notfound.title")}</h1>
            <p className="mt-3 max-w-md text-slate-400">{c("global.notfound.text")}</p>
            <Link to="/" className="mt-8 rounded-xl bg-amber-500 px-7 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-400">
                {c("global.notfound.button")}
            </Link>
        </section>
    );
};

export default NotFound;
