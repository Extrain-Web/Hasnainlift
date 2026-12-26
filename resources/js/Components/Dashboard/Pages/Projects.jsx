import Icon from "../../Shared/Icon";
import { PageHeader, Panel, Badge, Button, IconButton, SearchInput, Pagination } from "../UI";
import { initialProjects } from "../data";

const summary = [
    { label: "Total Projects", value: "128", icon: "building" },
    { label: "Lifts Installed", value: "540+", icon: "up" },
    { label: "Featured on Website", value: "4", icon: "award" },
    { label: "Ongoing", value: "9", icon: "clock" },
];

const Projects = () => {
    return (
        <div className="space-y-6">
            <PageHeader title="Projects" subtitle="Portfolio projects and case studies shown on the website.">
                <Button icon="plus">Add Project</Button>
            </PageHeader>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {summary.map((item) => (
                    <div key={item.label} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-5">
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/10 text-teal-300 ring-1 ring-teal-400/20">
                            <Icon name={item.icon} className="h-5 w-5" />
                        </span>
                        <div>
                            <p className="font-heading text-2xl font-semibold text-white">{item.value}</p>
                            <p className="text-sm text-slate-400">{item.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            <Panel title="All Projects" action={<SearchInput placeholder="Search projects..." />} bodyClassName="">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left text-sm">
                        <thead className="text-xs tracking-wider text-slate-500 uppercase">
                            <tr>
                                <th className="px-5 py-3 font-medium">Project</th>
                                <th className="px-5 py-3 font-medium">Location</th>
                                <th className="px-5 py-3 font-medium">Year</th>
                                <th className="px-5 py-3 font-medium">Lifts</th>
                                <th className="px-5 py-3 font-medium">Website</th>
                                <th className="px-5 py-3 text-right font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {initialProjects.map((project) => (
                                <tr key={project.id} className="transition hover:bg-white/[0.03]">
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-4">
                                            <img src={project.image} alt={project.name} className="h-14 w-20 rounded-lg object-cover" />
                                            <div className="max-w-xs">
                                                <p className="font-medium text-white">{project.name}</p>
                                                <p className="line-clamp-1 text-xs text-slate-500">{project.description}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 text-slate-300">{project.location}</td>
                                    <td className="px-5 py-4 text-slate-300">{project.year}</td>
                                    <td className="px-5 py-4">
                                        <span className="rounded-lg bg-white/5 px-2.5 py-1 font-medium text-white">{project.lifts}</span>
                                    </td>
                                    <td className="px-5 py-4">
                                        <Badge tone={project.featured ? "amber" : "slate"}>{project.featured ? "Featured" : "Hidden"}</Badge>
                                    </td>
                                    <td className="px-5 py-4">
                                        <div className="flex justify-end gap-2">
                                            <IconButton icon="eye" label="Preview" />
                                            <IconButton icon="edit" label="Edit" />
                                            <IconButton icon="trash" label="Delete" tone="danger" />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <Pagination shown="1–4" total="128" />
            </Panel>
        </div>
    );
};

export default Projects;
