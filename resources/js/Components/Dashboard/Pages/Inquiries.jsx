import Icon from "../../Shared/Icon";
import { PageHeader, Panel, Badge, Button, IconButton, SearchInput, FilterTabs, Pagination } from "../UI";
import { initialInquiries, INQUIRY_STATUSES, STATUS_TONE, formatDate } from "../data";

const selected = initialInquiries[1];

const Inquiries = () => {
    const tabs = [
        { label: "All", count: initialInquiries.length },
        ...INQUIRY_STATUSES.map((status) => ({
            label: status,
            count: initialInquiries.filter((item) => item.status === status).length,
        })),
    ];

    return (
        <div className="space-y-6">
            <PageHeader title="Inquiries" subtitle="All quote requests and messages from the website contact forms.">
                <Button variant="secondary" icon="upload">
                    Export CSV
                </Button>
            </PageHeader>

            <div className="grid gap-6 2xl:grid-cols-[1fr_380px]">
                {/* List */}
                <Panel bodyClassName="">
                    <div className="flex flex-col gap-4 border-b border-white/5 p-5 xl:flex-row xl:items-center xl:justify-between">
                        <FilterTabs items={tabs} />
                        <SearchInput placeholder="Search name, phone, location..." />
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[820px] text-left text-sm">
                            <thead className="text-xs tracking-wider text-slate-500 uppercase">
                                <tr>
                                    <th className="px-5 py-3 font-medium">Client</th>
                                    <th className="px-5 py-3 font-medium">Inquiry</th>
                                    <th className="px-5 py-3 font-medium">Building</th>
                                    <th className="px-5 py-3 font-medium">Date</th>
                                    <th className="px-5 py-3 font-medium">Status</th>
                                    <th className="px-5 py-3 text-right font-medium">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {initialInquiries.slice(0, 10).map((item) => (
                                    <tr
                                        key={item.id}
                                        className={`transition hover:bg-white/[0.03] ${item.id === selected.id ? "bg-amber-500/[0.05]" : ""}`}
                                    >
                                        <td className="px-5 py-3.5">
                                            <div className="flex items-center gap-3">
                                                <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white">
                                                    {item.name.split(" ").map((n) => n[0]).join("")}
                                                    {item.status === "New" && (
                                                        <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-slate-900 bg-teal-400" />
                                                    )}
                                                </span>
                                                <div>
                                                    <p className="font-medium text-white">{item.name}</p>
                                                    <p className="text-xs text-slate-500">{item.phone}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-5 py-3.5">
                                            <p className="text-slate-200">{item.type}</p>
                                            <p className="text-xs text-slate-500">
                                                {item.lifts} lift{item.lifts > 1 ? "s" : ""} · {item.floors} floors
                                            </p>
                                        </td>
                                        <td className="px-5 py-3.5">
                                            <p className="text-slate-300">{item.building}</p>
                                            <p className="text-xs text-slate-500">{item.location}</p>
                                        </td>
                                        <td className="px-5 py-3.5 text-slate-400">{formatDate(item.date)}</td>
                                        <td className="px-5 py-3.5">
                                            <Badge tone={STATUS_TONE[item.status]}>{item.status}</Badge>
                                        </td>
                                        <td className="px-5 py-3.5">
                                            <div className="flex justify-end gap-2">
                                                <IconButton icon="eye" label="View" />
                                                <IconButton icon="phone" label="Call" />
                                                <IconButton icon="trash" label="Delete" tone="danger" />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <Pagination shown="1–10" total={initialInquiries.length} />
                </Panel>

                {/* Detail card */}
                <Panel title="Inquiry Details" action={<Badge tone={STATUS_TONE[selected.status]}>{selected.status}</Badge>}>
                    <div className="flex items-center gap-4">
                        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-teal-600 text-lg font-semibold text-white">
                            {selected.name.split(" ").map((n) => n[0]).join("")}
                        </span>
                        <div>
                            <p className="text-lg font-semibold text-white">{selected.name}</p>
                            <p className="text-sm text-slate-400">{selected.company}</p>
                        </div>
                    </div>

                    <dl className="mt-6 space-y-3 text-sm">
                        {[
                            ["phone", selected.phone],
                            ["mail", selected.email],
                            ["pin", selected.location],
                            ["building", `${selected.building} · ${selected.floors} floors · ${selected.lifts} lifts`],
                            ["clock", formatDate(selected.date)],
                        ].map(([icon, text]) => (
                            <div key={icon} className="flex items-center gap-3 text-slate-300">
                                <Icon name={icon} className="h-4 w-4 text-teal-300" />
                                {text}
                            </div>
                        ))}
                    </dl>

                    <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                        <p className="text-xs font-medium tracking-wider text-slate-500 uppercase">Message</p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-300">{selected.message}</p>
                    </div>

                    <p className="mt-6 mb-2 text-xs font-medium tracking-wider text-slate-500 uppercase">Update Status</p>
                    <div className="flex flex-wrap gap-2">
                        {INQUIRY_STATUSES.map((status) => (
                            <span
                                key={status}
                                className={`rounded-lg border px-3 py-1.5 text-xs ${
                                    status === selected.status ? "border-teal-400 bg-teal-500/15 text-teal-200" : "border-white/10 text-slate-400"
                                }`}
                            >
                                {status}
                            </span>
                        ))}
                    </div>

                    <p className="mt-6 mb-2 text-xs font-medium tracking-wider text-slate-500 uppercase">Internal Note</p>
                    <textarea
                        rows={3}
                        placeholder="Add a note for the sales team..."
                        className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-teal-400/60"
                    />

                    <div className="mt-5 grid grid-cols-2 gap-3">
                        <Button variant="secondary" icon="mail">
                            Email
                        </Button>
                        <Button icon="phone">Call Client</Button>
                    </div>
                </Panel>
            </div>
        </div>
    );
};

export default Inquiries;
