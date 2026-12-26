import Icon from "../../Shared/Icon";
import { PageHeader, Panel, Button, IconButton, Switch, SearchInput, Field } from "../UI";
import { initialFaqs } from "../data";

const Faqs = () => {
    return (
        <div className="space-y-6">
            <PageHeader title="FAQs" subtitle="Questions and answers shown in the FAQ section of the website.">
                <Button icon="plus">Add Question</Button>
            </PageHeader>

            <div className="grid gap-6 xl:grid-cols-[1fr_400px]">
                <Panel title={`${initialFaqs.length} Questions`} action={<SearchInput placeholder="Search questions..." />} bodyClassName="p-3">
                    <ul className="space-y-2">
                        {initialFaqs.map((faq, index) => (
                            <li
                                key={faq.id}
                                className={`flex items-start gap-4 rounded-xl border p-4 transition ${
                                    index === 0 ? "border-teal-400/50 bg-teal-500/[0.06]" : "border-transparent hover:border-white/10 hover:bg-white/[0.02]"
                                }`}
                            >
                                {/* Drag handle */}
                                <span className="mt-1 cursor-grab text-slate-600" title="Drag to reorder">
                                    <Icon name="menu" className="h-4 w-4" />
                                </span>
                                <span className="rounded-md border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 font-mono text-xs font-semibold text-amber-400">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <div className="min-w-0 flex-1">
                                    <p className="font-medium text-white">{faq.question}</p>
                                    <p className="mt-1 line-clamp-2 text-sm text-slate-400">{faq.answer}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Switch on={faq.published} />
                                    <IconButton icon="edit" label="Edit" />
                                    <IconButton icon="trash" label="Delete" tone="danger" />
                                </div>
                            </li>
                        ))}
                    </ul>
                </Panel>

                {/* Edit form */}
                <Panel title="Edit Question" className="h-fit">
                    <div className="grid gap-4">
                        <Field label="Question" value={initialFaqs[0].question} full />
                        <Field label="Answer" value={initialFaqs[0].answer} rows={6} />
                        <div className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3">
                            <span className="text-sm text-slate-200">Show on website</span>
                            <Switch on />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <Button variant="secondary">Cancel</Button>
                            <Button icon="check">Save Changes</Button>
                        </div>
                    </div>
                </Panel>
            </div>
        </div>
    );
};

export default Faqs;
