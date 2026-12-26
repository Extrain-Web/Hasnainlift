import { useLayoutEffect, useRef } from "react";
import Ico from "../icons";
import { inputClass } from "../ui";
import MediaField from "./MediaField";

const AutoTextarea = ({ id, value, onChange, describedBy }) => {
    const ref = useRef(null);
    useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return;
        el.style.height = "auto";
        el.style.height = `${el.scrollHeight + 2}px`;
    }, [value]);
    return (
        <div>
            <textarea
                ref={ref}
                id={id}
                rows={3}
                value={value ?? ""}
                onChange={(e) => onChange(e.target.value)}
                aria-describedby={describedBy}
                className={`${inputClass} min-h-24 resize-none overflow-hidden leading-relaxed`}
            />
            <p className="mt-1 text-right text-xs text-slate-500">{(value ?? "").length} characters</p>
        </div>
    );
};

const Toggle = ({ id, value, onChange }) => {
    const on = value !== "no";
    return (
        <div className="flex items-center gap-3">
            <button
                type="button"
                id={id}
                role="switch"
                aria-checked={on}
                onClick={() => onChange(on ? "no" : "yes")}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${on ? "bg-amber-500" : "bg-white/15"}`}
            >
                <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-5" : "translate-x-0.5"}`} />
            </button>
            <span className={`text-sm font-medium ${on ? "text-amber-300" : "text-slate-400"}`}>{on ? "On" : "Off"}</span>
        </div>
    );
};

const SelectControl = ({ id, field, value, onChange }) => {
    const options = field.options || [];
    const known = options.some((o) => o.value === value);
    return (
        <select id={id} value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={inputClass}>
            {!known && value !== undefined && value !== null && value !== "" && <option value={value}>{`(custom) ${value}`}</option>}
            {!known && (value === undefined || value === null || value === "") && <option value="">- choose -</option>}
            {options.map((o) => (
                <option key={o.value} value={o.value}>
                    {o.label}
                </option>
            ))}
        </select>
    );
};

// The input for one non-list field, chosen by field.type
export const FieldControl = ({ field, value, onChange, id }) => {
    switch (field.type) {
        case "toggle":
            return <Toggle id={id} value={value} onChange={onChange} />;
        case "select":
            return <SelectControl id={id} field={field} value={value} onChange={onChange} />;
        case "textarea":
            return <AutoTextarea id={id} value={value} onChange={onChange} />;
        case "image":
        case "video":
        case "file":
            return <MediaField field={field} value={value} onChange={onChange} id={id} />;
        case "url":
            return <input id={id} type="text" inputMode="url" value={value ?? ""} onChange={(e) => onChange(e.target.value)} placeholder="https:// or /page" className={inputClass} />;
        default:
            return <input id={id} type="text" value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={inputClass} />;
    }
};

// Label + help + modified dot + reset button around a control
export const FieldBlock = ({ field, id, children, modified, onReset }) => (
    <div>
        <div className="mb-1.5 flex items-center gap-2">
            <label htmlFor={id} className="text-sm font-medium text-slate-200">
                {field.label}
            </label>
            {modified && (
                <>
                    <span className="h-2 w-2 rounded-full bg-amber-400" title="Changed from default" aria-label="Modified" />
                    {onReset && (
                        <button
                            type="button"
                            onClick={onReset}
                            className="ml-auto inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs text-slate-400 hover:bg-white/5 hover:text-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                        >
                            <Ico name="undo" className="h-3 w-3" /> Reset to default
                        </button>
                    )}
                </>
            )}
        </div>
        {children}
        {field.help && <p className="mt-1.5 text-xs text-slate-500">{field.help}</p>}
    </div>
);
