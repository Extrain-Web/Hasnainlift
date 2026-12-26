import { Link } from "react-router";
import { groups } from "../../../content/schema";
import { useEditor } from "../editor/editorContext";
import Ico from "../icons";
import { Badge, EmptyState, PageHeader } from "../ui";

const PagesList = () => {
    const { isModified, getValue } = useEditor();
    return (
        <>
            <PageHeader title="Pages" subtitle="Choose a page to edit its text, images, videos and lists." />
            {!groups.length ? (
                <EmptyState icon="pages" title="No editable pages" text="The content schema is empty." />
            ) : (
                <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {groups.map((g) => {
                        const fields = g.sections.flatMap((s) => s.fields);
                        const custom = fields.filter((f) => isModified(f.key)).length;
                        const hiddenCount = fields.filter((f) => f.type === "toggle" && f.key.endsWith(".show") && getValue(f.key) === "no").length;
                        return (
                            <Link
                                key={g.id}
                                to={`/admin/pages/${g.id}`}
                                className="group flex flex-col rounded-2xl border border-white/10 bg-slate-900/60 p-5 transition hover:border-amber-400/40 hover:bg-slate-900"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/10 text-teal-300">
                                        <Ico name="pages" className="h-5 w-5" />
                                    </span>
                                    <span className="flex flex-wrap justify-end gap-1.5">
                                        {hiddenCount > 0 && (
                                            <Badge tone="red">
                                                {hiddenCount} hidden section{hiddenCount === 1 ? "" : "s"}
                                            </Badge>
                                        )}
                                        {custom > 0 && <Badge tone="amber">{custom} customised</Badge>}
                                    </span>
                                </div>
                                <h2 className="mt-4 font-semibold text-white">{g.label}</h2>
                                <p className="mt-1 flex-1 text-sm text-slate-400">{g.description}</p>
                                <p className="mt-4 flex items-center justify-between text-xs text-slate-500">
                                    <span>
                                        {g.sections.length} section{g.sections.length === 1 ? "" : "s"} - {fields.length} field{fields.length === 1 ? "" : "s"}
                                    </span>
                                    <Ico name="right" className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:text-amber-300" />
                                </p>
                            </Link>
                        );
                    })}
                </div>
            )}
        </>
    );
};

export default PagesList;
