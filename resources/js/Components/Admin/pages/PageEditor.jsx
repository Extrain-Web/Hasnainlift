import { useState } from "react";
import { Link, useParams } from "react-router";
import { groups } from "../../../content/schema";
import { FieldBlock, FieldControl } from "../editor/FieldControl";
import ListField from "../editor/ListField";
import { useEditor } from "../editor/editorContext";
import Ico from "../icons";
import { Badge, Button, EmptyState, PageHeader, inputClass } from "../ui";
import { groupPath } from "../utils";

const isSectionToggle = (f) => f.type === "toggle" && f.key.endsWith(".show");

const matches = (f, term) => !term || [f.label, f.key, f.help].some((v) => String(v || "").toLowerCase().includes(term));

const Field = ({ field }) => {
    const { getValue, setValue, resetField, isModified } = useEditor();
    const id = `f-${field.key}`;
    const value = getValue(field.key);
    const onChange = (v) => setValue(field.key, v);
    return (
        <FieldBlock field={field} id={id} modified={isModified(field.key)} onReset={() => resetField(field.key)}>
            {field.type === "list" ? <ListField field={field} value={value} onChange={onChange} /> : <FieldControl field={field} id={id} value={value} onChange={onChange} />}
        </FieldBlock>
    );
};

const GroupEditor = ({ group }) => {
    const { isModified, getValue } = useEditor();
    const [open, setOpen] = useState(() => new Set(group.sections[0] ? [group.sections[0].id] : []));
    const [search, setSearch] = useState("");
    const term = search.trim().toLowerCase();

    const toggle = (id) =>
        setOpen((s) => {
            const n = new Set(s);
            if (n.has(id)) n.delete(id);
            else n.add(id);
            return n;
        });

    const visible = group.sections.map((s) => ({
            ...s,
            toggleKey: s.fields.find(isSectionToggle)?.key,
            shown: [...s.fields.filter(isSectionToggle), ...s.fields.filter((f) => !isSectionToggle(f))].filter((f) => matches(f, term)),
        })).filter((s) => s.shown.length);

    return (
        <>
            <div className="text-sm text-slate-400">
                <Link to="/admin/pages" className="hover:text-white">
                    Pages
                </Link>{" "}
                / <span className="text-slate-200">{group.label}</span>
            </div>
            <PageHeader title={group.label} subtitle={group.description}>
                <a
                    href={groupPath[group.id] || "/"}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
                >
                    <Ico name="external" /> View this page
                </a>
            </PageHeader>

            <div className="relative">
                <Ico name="search" className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search fields on this page..."
                    aria-label="Search fields"
                    className={`${inputClass} pl-10`}
                />
            </div>

            {!visible.length ? (
                <EmptyState icon="search" title="No fields found" text={`Nothing matches "${search}".`}>
                    <Button variant="secondary" size="sm" onClick={() => setSearch("")}>
                        Clear search
                    </Button>
                </EmptyState>
            ) : (
                <div className="space-y-4">
                    {visible.map((s) => {
                        const isOpen = !!term || open.has(s.id);
                        const hidden = s.toggleKey && getValue(s.toggleKey) === "no";
                        const changed = s.fields.filter((f) => isModified(f.key)).length;
                        return (
                            <section key={s.id} className="rounded-2xl border border-white/10 bg-slate-900/60">
                                <h2>
                                    <button
                                        type="button"
                                        onClick={() => toggle(s.id)}
                                        aria-expanded={isOpen}
                                        aria-controls={`sec-${group.id}-${s.id}`}
                                        className="flex w-full items-center gap-3 rounded-2xl px-5 py-4 text-left hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                                    >
                                        <span className="flex-1 font-semibold text-white">{s.label}</span>
                                        {hidden && <Badge tone="red">Hidden on website</Badge>}
                                        {changed > 0 && <Badge tone="amber">{changed} customised</Badge>}
                                        <span className="text-xs text-slate-500">
                                            {s.fields.length} field{s.fields.length === 1 ? "" : "s"}
                                        </span>
                                        <Ico name={isOpen ? "up" : "down"} className="h-4 w-4 text-slate-400" />
                                    </button>
                                </h2>
                                {isOpen && (
                                    <div id={`sec-${group.id}-${s.id}`} className="space-y-6 border-t border-white/5 p-5">
                                        {s.description && <p className="text-sm text-slate-400">{s.description}</p>}
                                        {s.shown.map((f) => (
                                            <Field key={f.key} field={f} />
                                        ))}
                                    </div>
                                )}
                            </section>
                        );
                    })}
                </div>
            )}
        </>
    );
};

const PageEditor = () => {
    const { groupId } = useParams();
    const group = groups.find((g) => g.id === groupId);
    if (!group) {
        return (
            <EmptyState icon="alert" title="Page not found" text="That page does not exist in the editor.">
                <Link to="/admin/pages" className="text-sm text-amber-400 hover:underline">
                    Back to pages
                </Link>
            </EmptyState>
        );
    }
    return <GroupEditor key={group.id} group={group} />;
};

export default PageEditor;
