import Icon from "../../Shared/Icon";
import { PageHeader, Badge, Button, IconButton, Switch } from "../UI";
import { initialOffices } from "../data";

const Offices = () => {
    return (
        <div className="space-y-6">
            <PageHeader title="Offices" subtitle="Division offices shown on the 'Presence in Every Division' map.">
                <Button icon="plus">Add Office</Button>
            </PageHeader>

            <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-4">
                {initialOffices.map((office) => {
                    const isHQ = office.type === "Head Office";
                    return (
                        <div
                            key={office.id}
                            className={`relative overflow-hidden rounded-2xl border bg-slate-900/60 p-5 transition hover:-translate-y-1 ${
                                isHQ ? "border-amber-400/40" : "border-white/10 hover:border-white/20"
                            }`}
                        >
                            {isHQ && <div className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-amber-500/20 blur-2xl" />}
                            <div className="relative flex items-start justify-between">
                                <span
                                    className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${
                                        isHQ ? "bg-amber-500/10 text-amber-400 ring-amber-400/30" : "bg-teal-500/10 text-teal-300 ring-teal-400/20"
                                    }`}
                                >
                                    <Icon name={isHQ ? "building" : "pin"} className="h-5 w-5" />
                                </span>
                                <Switch on={office.active} />
                            </div>

                            <h3 className="relative mt-4 text-lg font-semibold text-white">{office.division}</h3>
                            <div className="relative mt-1">
                                <Badge tone={isHQ ? "amber" : "teal"}>{office.type}</Badge>
                            </div>

                            <div className="relative mt-4 space-y-2 text-sm">
                                <p className="flex items-start gap-2 text-slate-400">
                                    <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" /> {office.address}
                                </p>
                                <p className="flex items-center gap-2 text-slate-300">
                                    <Icon name="phone" className="h-4 w-4 text-slate-500" /> {office.phone}
                                </p>
                            </div>

                            <div className="relative mt-5 flex items-center justify-between border-t border-white/5 pt-4">
                                <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> 24/7 Service Active
                                </span>
                                <div className="flex gap-2">
                                    <IconButton icon="edit" label="Edit" />
                                    <IconButton icon="trash" label="Delete" tone="danger" />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Offices;
