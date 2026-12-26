import { memo, useCallback, useEffect, useRef, useState } from "react";
import Ico from "../icons";
import { Button, ConfirmDialog, IconButton } from "../ui";
import { clone, uid } from "../utils";
import { FieldBlock, FieldControl } from "./FieldControl";

// Stable temporary row ids that are never saved: kept in a WeakMap keyed by the item object
const ids = new WeakMap();
const idOf = (item) => {
    if (item === null || typeof item !== "object") return String(item);
    if (!ids.has(item)) ids.set(item, uid());
    return ids.get(item);
};
const withId = (next, prev) => {
    ids.set(next, idOf(prev));
    return next;
};

// Sensible empty value for a new field
const emptyValue = (f) => {
    if (f.type === "toggle") return "yes";
    if (f.type === "select") return f.options?.[0]?.value ?? "";
    if (f.type === "list") return [];
    return "";
};
const emptyItem = (itemFields) => Object.fromEntries(itemFields.map((f) => [f.key, emptyValue(f)]));

const Row = memo(function Row({ item, index, count, rowId, isOpen, field, label, onToggle, onUpdate, onMove, onDuplicate, onAskDelete }) {
    const itemFields = field.itemFields || [];
    const title = (field.itemTitleKey && item?.[field.itemTitleKey]) || `${label} ${index + 1}`;
    const hidden = item?.show === "no" || item?.visible === "no";
    return (
        <li className={`rounded-xl border bg-slate-950/40 ${hidden ? "border-white/5 opacity-80" : "border-white/10"}`}>
            <div className="flex items-center gap-1 px-2 py-1.5">
                <button
                    type="button"
                    onClick={() => onToggle(rowId)}
                    aria-expanded={isOpen}
                    className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2 py-1.5 text-left hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/5 text-xs text-slate-400">{index + 1}</span>
                    <span className="min-w-0 flex-1 truncate text-sm font-medium text-white">{String(title)}</span>
                    {hidden && <span className="shrink-0 rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-medium text-slate-300">Hidden</span>}
                    <Ico name={isOpen ? "up" : "down"} className="h-4 w-4 shrink-0 text-slate-400" />
                </button>
                <IconButton icon="up" label="Move up" disabled={index === 0} onClick={() => onMove(index, -1)} />
                <IconButton icon="down" label="Move down" disabled={index === count - 1} onClick={() => onMove(index, 1)} />
                <IconButton icon="copy" label="Duplicate" onClick={() => onDuplicate(index)} />
                <IconButton icon="trash" tone="danger" label="Delete" onClick={() => onAskDelete(index)} />
            </div>
            {isOpen && (
                <div className="space-y-4 border-t border-white/5 p-4">
                    {itemFields.map((f) => {
                        const fid = `${field.key}-${rowId}-${f.key}`;
                        return (
                            <FieldBlock key={f.key} field={f} id={fid}>
                                {f.type === "list" ? (
                                    <ListField field={{ ...f, key: fid }} value={item?.[f.key]} onChange={(v) => onUpdate(index, f.key, v)} />
                                ) : (
                                    <FieldControl field={f} id={fid} value={item?.[f.key]} onChange={(v) => onUpdate(index, f.key, v)} />
                                )}
                            </FieldBlock>
                        );
                    })}
                </div>
            )}
        </li>
    );
});

const ListField = ({ field, value, onChange }) => {
    const items = Array.isArray(value) ? value : [];
    const itemFields = field.itemFields || [];
    const label = field.itemLabel || "Item";
    const [open, setOpen] = useState(() => new Set());
    const [confirm, setConfirm] = useState(null);

    // latest values for stable callbacks (keeps memoised rows from re-rendering on every keystroke)
    const itemsRef = useRef(items);
    const onChangeRef = useRef(onChange);
    useEffect(() => {
        itemsRef.current = items;
        onChangeRef.current = onChange;
    });
    const commit = useCallback((next) => {
        itemsRef.current = next;
        onChangeRef.current(next);
    }, []);

    const toggle = useCallback(
        (id) =>
            setOpen((s) => {
                const n = new Set(s);
                if (n.has(id)) n.delete(id);
                else n.add(id);
                return n;
            }),
        [],
    );

    const update = useCallback(
        (index, key, v) => commit(itemsRef.current.map((it, i) => (i === index ? withId({ ...it, [key]: v }, it) : it))),
        [commit],
    );

    const move = useCallback(
        (index, dir) => {
            const cur = itemsRef.current;
            const to = index + dir;
            if (to < 0 || to >= cur.length) return;
            const next = [...cur];
            [next[index], next[to]] = [next[to], next[index]];
            commit(next);
        },
        [commit],
    );

    const duplicate = useCallback(
        (index) => {
            const cur = itemsRef.current;
            const copy = clone(cur[index]);
            setOpen((s) => new Set(s).add(idOf(copy)));
            commit([...cur.slice(0, index + 1), copy, ...cur.slice(index + 1)]);
        },
        [commit],
    );

    const add = () => {
        const item = emptyItem(itemFields);
        setOpen((s) => new Set(s).add(idOf(item)));
        commit([...itemsRef.current, item]);
    };

    const remove = (index) => {
        commit(itemsRef.current.filter((_, i) => i !== index));
        setConfirm(null);
    };

    return (
        <div className="space-y-3">
            {items.length === 0 && <p className="rounded-xl border border-dashed border-white/15 px-4 py-6 text-center text-sm text-slate-500">No {label.toLowerCase()}s yet.</p>}

            <ul className="space-y-3">
                {items.map((item, index) => {
                    const rowId = idOf(item);
                    return (
                        <Row
                            key={rowId}
                            item={item}
                            index={index}
                            count={items.length}
                            rowId={rowId}
                            isOpen={open.has(rowId)}
                            field={field}
                            label={label}
                            onToggle={toggle}
                            onUpdate={update}
                            onMove={move}
                            onDuplicate={duplicate}
                            onAskDelete={setConfirm}
                        />
                    );
                })}
            </ul>

            <Button variant="secondary" size="sm" icon="plus" onClick={add}>
                Add {label}
            </Button>

            <ConfirmDialog
                open={confirm !== null}
                title={`Delete this ${label.toLowerCase()}?`}
                message="It will be removed when you save. You can still discard the change before saving."
                onConfirm={() => remove(confirm)}
                onCancel={() => setConfirm(null)}
            />
        </div>
    );
};

export default ListField;
