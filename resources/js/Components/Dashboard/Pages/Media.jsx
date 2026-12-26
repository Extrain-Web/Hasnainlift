import Icon from "../../Shared/Icon";
import { PageHeader, Badge, Button, IconButton, FilterTabs } from "../UI";
import { initialMedia, MEDIA_TYPES, formatDate } from "../data";

const typeTone = { Photo: "teal", Video: "red", Brochure: "amber", News: "sky" };

const Media = () => {
    const tabs = [{ label: "All Files", count: initialMedia.length }, ...MEDIA_TYPES.map((type) => ({ label: type }))];

    return (
        <div className="space-y-6">
            <PageHeader title="Media Library" subtitle="Photos, videos, brochures (PDF) and news for the Media page.">
                <Button variant="secondary" icon="grid">
                    Grid View
                </Button>
                <Button icon="upload">Upload Files</Button>
            </PageHeader>

            {/* Upload zone */}
            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/15 bg-white/[0.02] px-6 py-12 text-center transition hover:border-teal-400/50">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400/20 to-amber-400/20 text-teal-300">
                    <Icon name="upload" className="h-7 w-7" />
                </span>
                <p className="mt-4 font-medium text-white">
                    Drag &amp; drop files here, or <span className="text-amber-400">browse</span>
                </p>
                <p className="mt-1 text-sm text-slate-500">JPG, PNG, MP4 or PDF — up to 20 MB each</p>
            </div>

            <FilterTabs items={tabs} />

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {initialMedia.map((item) => (
                    <div key={item.id} className="group overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60">
                        <div className="relative h-48 overflow-hidden">
                            <img src={item.url} alt={item.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                            {/* Hover actions */}
                            <div className="absolute inset-0 flex items-center justify-center gap-2 bg-slate-950/70 opacity-0 transition group-hover:opacity-100">
                                <IconButton icon="eye" label="Preview" />
                                <IconButton icon="edit" label="Rename" />
                                <IconButton icon="trash" label="Delete" tone="danger" />
                            </div>
                            <span className="absolute top-3 left-3">
                                <Badge tone={typeTone[item.type]}>{item.type}</Badge>
                            </span>
                        </div>
                        <div className="flex items-center justify-between p-4">
                            <div className="min-w-0">
                                <p className="truncate font-medium text-white">{item.title}</p>
                                <p className="text-xs text-slate-500">{formatDate(item.date)} · 1.2 MB</p>
                            </div>
                            <Icon name="image" className="h-5 w-5 shrink-0 text-slate-600" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Media;
