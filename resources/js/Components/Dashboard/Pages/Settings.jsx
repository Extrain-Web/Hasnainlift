import Icon from "../../Shared/Icon";
import { PageHeader, Panel, Button, Switch, Field } from "../UI";
import { initialSettings as s } from "../data";

const sections = [
    { label: "General", icon: "gear" },
    { label: "Contact Info", icon: "phone" },
    { label: "Social Links", icon: "users" },
    { label: "SEO", icon: "search" },
    { label: "Notifications", icon: "bell" },
    { label: "Security", icon: "shield" },
];

const Settings = () => {
    return (
        <div className="space-y-6">
            <PageHeader title="Settings" subtitle="Company information, SEO and website preferences.">
                <Button variant="secondary">Discard</Button>
                <Button icon="check">Save Changes</Button>
            </PageHeader>

            <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
                {/* Settings menu */}
                <nav className="h-fit rounded-2xl border border-white/10 bg-slate-900/60 p-2">
                    {sections.map((item, index) => (
                        <button
                            key={item.label}
                            type="button"
                            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                                index === 0 ? "bg-amber-500/10 font-medium text-amber-300" : "text-slate-400 hover:bg-white/5 hover:text-white"
                            }`}
                        >
                            <Icon name={item.icon} className="h-4 w-4" />
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="space-y-6">
                    <Panel title="Company Profile">
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                            <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-teal-600 shadow-lg shadow-teal-500/30">
                                <svg viewBox="0 0 24 24" className="h-10 w-10 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="5" y="3" width="14" height="18" rx="2" />
                                    <path d="M9 9l3-3 3 3M9 15l3 3 3-3" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </span>
                            <div>
                                <p className="font-medium text-white">Company Logo</p>
                                <p className="text-sm text-slate-500">SVG or PNG, at least 512×512px</p>
                                <div className="mt-3 flex gap-2">
                                    <Button variant="secondary" icon="upload">
                                        Upload New
                                    </Button>
                                    <Button variant="danger">Remove</Button>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 grid gap-4 sm:grid-cols-2">
                            <Field label="Company Name" value={s.companyName} />
                            <Field label="Tagline" value={s.tagline} />
                        </div>
                    </Panel>

                    <Panel title="Contact Information">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field label="Hotline" value={s.phone} />
                            <Field label="Email" value={s.email} type="email" />
                            <Field label="Head Office Address" value={s.address} full />
                        </div>
                    </Panel>

                    <Panel title="Social Links">
                        <div className="grid gap-4 sm:grid-cols-3">
                            <Field label="Facebook" value="https://facebook.com/" />
                            <Field label="YouTube" value="https://youtube.com/" />
                            <Field label="LinkedIn" value="https://linkedin.com/" />
                        </div>
                    </Panel>

                    <Panel title="SEO">
                        <div className="grid gap-4">
                            <Field label="Meta Title" value={s.seoTitle} full />
                            <Field label="Meta Description" value={s.seoDescription} rows={3} />
                        </div>
                        {/* Google preview */}
                        <div className="mt-5 rounded-xl border border-white/10 bg-white p-4">
                            <p className="text-xs text-slate-500">www.hasnainlift.com</p>
                            <p className="mt-0.5 text-lg text-blue-700">{s.seoTitle}</p>
                            <p className="text-sm text-slate-600">{s.seoDescription}</p>
                        </div>
                    </Panel>

                    <Panel title="Preferences">
                        <ul className="divide-y divide-white/5">
                            {[
                                ["Email me when a new inquiry arrives", true],
                                ["Weekly performance report", true],
                                ["Show Dark / Light mode toggle on website", true],
                                ["Maintenance mode (hide website from visitors)", false],
                            ].map(([label, on]) => (
                                <li key={label} className="flex items-center justify-between gap-4 py-3.5">
                                    <span className="text-sm text-slate-300">{label}</span>
                                    <Switch on={on} />
                                </li>
                            ))}
                        </ul>
                    </Panel>
                </div>
            </div>
        </div>
    );
};

export default Settings;
