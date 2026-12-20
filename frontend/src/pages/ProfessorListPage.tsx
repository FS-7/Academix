import { useMemo, useState } from "react";
import { Grid2X2, List, Mail, Plus, Search, Star, UserRound, X } from "lucide-react";

import { PageHeader, Section } from "../components/site/ui-bits";
import { professors } from "../lib/data";
import { NavLink } from "react-router-dom";

type ViewMode = "cards" | "list";

function ProfessorListPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("cards");
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All departments");
  const [designation, setDesignation] = useState("All designations");
  const [groupByDepartment, setGroupByDepartment] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [professorRecords, setProfessorRecords] = useState(professors);

  const departments = [...new Set(professorRecords.map((professor) => professor.department))].sort();
  const designations = [...new Set(professorRecords.map((professor) => professor.designation))].sort();
  const filteredProfessors = useMemo(() => {
    const search = query.trim().toLowerCase();
    return professorRecords.filter((professor) => {
      const matchesSearch = !search || [professor.name, professor.code, professor.email, professor.department, ...professor.subjects]
        .some((value) => value.toLowerCase().includes(search));
      return matchesSearch &&
        (department === "All departments" || professor.department === department) &&
        (designation === "All designations" || professor.designation === designation);
    });
  }, [department, designation, professorRecords, query]);

  const groupedProfessors = useMemo(() => filteredProfessors.reduce<Record<string, typeof professors>>((groups, professor) => {
    (groups[professor.department] ??= []).push(professor);
    return groups;
  }, {}), [filteredProfessors]);

  return (
    <div>
      <PageHeader eyebrow="Faculty module" title="Professors" description="Search and browse faculty records across every department." />
      <Section title="Professor directory" description={`${filteredProfessors.length} professors shown`}>
        <div className="mb-5 flex justify-end"><button type="button" onClick={() => setShowForm((value) => !value)} className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground">{showForm ? <X className="size-4" /> : <Plus className="size-4" />}{showForm ? "Close form" : "Add professor"}</button></div>
        {showForm ? <ProfessorForm departments={departments} designations={designations} onSubmit={(professor) => { setProfessorRecords((records) => [...records, { ...professor, id: `p${Date.now()}` }]); setShowForm(false); }} /> : null}
        <div className="surface-card mb-5 flex flex-col gap-3 p-4 xl:flex-row xl:items-center">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, code, subject..." aria-label="Search professors" className="h-9 w-full rounded-md border border-border bg-background pl-9 pr-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring" />
          </div>
          <select value={department} onChange={(event) => setDepartment(event.target.value)} aria-label="Filter by department" className="h-9 rounded-md border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"><option>All departments</option>{departments.map((item) => <option key={item}>{item}</option>)}</select>
          <select value={designation} onChange={(event) => setDesignation(event.target.value)} aria-label="Filter by designation" className="h-9 rounded-md border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"><option>All designations</option>{designations.map((item) => <option key={item}>{item}</option>)}</select>
          <label className="flex h-9 items-center gap-2 whitespace-nowrap text-sm"><input type="checkbox" checked={groupByDepartment} onChange={(event) => setGroupByDepartment(event.target.checked)} className="size-4 accent-primary" />Group by department</label>
          <div className="flex rounded-md border border-border p-0.5" aria-label="View mode"><button type="button" onClick={() => setViewMode("cards")} aria-label="Card view" aria-pressed={viewMode === "cards"} className={`rounded px-2 py-1.5 ${viewMode === "cards" ? "bg-secondary text-foreground" : "text-muted-foreground"}`}><Grid2X2 className="size-4" /></button><button type="button" onClick={() => setViewMode("list")} aria-label="List view" aria-pressed={viewMode === "list"} className={`rounded px-2 py-1.5 ${viewMode === "list" ? "bg-secondary text-foreground" : "text-muted-foreground"}`}><List className="size-4" /></button></div>
        </div>
        {filteredProfessors.length === 0 ? <div className="surface-card p-10 text-center text-sm text-muted-foreground">No professors match the selected filters.</div> : groupByDepartment ? <div className="space-y-8">{Object.entries(groupedProfessors).map(([name, items]) => <ProfessorGroup key={name} name={name} professors={items} viewMode={viewMode} />)}</div> : <ProfessorResults professors={filteredProfessors} viewMode={viewMode} />}
      </Section>
    </div>
  );
}

function ProfessorForm({ departments, designations, onSubmit }: { departments: string[]; designations: string[]; onSubmit: (professor: { code: string; name: string; department: string; designation: string; experience: number; rating: number; subjects: string[]; email: string }) => void }) {
  const [form, setForm] = useState({ code: "", name: "", department: departments[0] ?? "", designation: designations[0] ?? "", experience: "0", rating: "0", subjects: "", email: "" });
  const update = (key: string, value: string) => setForm((current) => ({ ...current, [key]: value }));
  return <form onSubmit={(event) => { event.preventDefault(); onSubmit({ ...form, experience: Number(form.experience), rating: Number(form.rating), subjects: form.subjects.split(",").map((subject) => subject.trim()).filter(Boolean) }); }} className="surface-card mb-5 grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-4"><h3 className="sm:col-span-2 lg:col-span-4 font-semibold">Add professor</h3>{([['name', 'Full name'], ['code', 'Faculty code'], ['email', 'Email'], ['subjects', 'Subjects (comma separated)']] as const).map(([key, label]) => <input key={key} required value={form[key]} onChange={(event) => update(key, event.target.value)} placeholder={label} className="h-9 rounded-md border border-border bg-background px-3 text-sm" />)}<select value={form.department} onChange={(event) => update("department", event.target.value)} className="h-9 rounded-md border border-border bg-background px-3 text-sm">{departments.map((item) => <option key={item}>{item}</option>)}</select><select value={form.designation} onChange={(event) => update("designation", event.target.value)} className="h-9 rounded-md border border-border bg-background px-3 text-sm">{designations.map((item) => <option key={item}>{item}</option>)}</select><input type="number" min="0" value={form.experience} onChange={(event) => update("experience", event.target.value)} placeholder="Experience (years)" className="h-9 rounded-md border border-border bg-background px-3 text-sm" /><input type="number" min="0" max="5" step="0.1" value={form.rating} onChange={(event) => update("rating", event.target.value)} placeholder="Rating" className="h-9 rounded-md border border-border bg-background px-3 text-sm" /><button className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground sm:col-span-2 lg:col-span-4">Save professor</button></form>;
}

function ProfessorGroup({ name, professors: items, viewMode }: { name: string; professors: typeof professors; viewMode: ViewMode }) {
  return (
      <section>
          <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold">{name}</h3>
              <span className="text-sm text-muted-foreground">
                  {items.length}{" "}
                  {items.length === 1 ? "professor" : "professors"}
              </span>
          </div>
          <ProfessorResults professors={items} viewMode={viewMode} />
      </section>
  );
}

function ProfessorResults({ professors: items, viewMode }: { professors: typeof professors; viewMode: ViewMode }) {
  if (viewMode === "list")
      return (
          <div className="surface-card overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm">
                  <thead>
                      <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                          <th className="px-4 py-3 font-medium">Professor</th>
                          <th className="px-4 py-3 font-medium">Department</th>
                          <th className="px-4 py-3 font-medium">Designation</th>
                          <th className="px-4 py-3 font-medium">Experience</th>
                          <th className="px-4 py-3 font-medium">Rating</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                      {items.map((professor) => (
                          <tr key={professor.id} className="hover:bg-muted/40">
                              <td className="px-4 py-3">
                                  <p className="font-medium">
                                      {professor.name}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                      {professor.code}
                                  </p>
                              </td>
                              <td className="px-4 py-3">
                                  {professor.department}
                              </td>
                              <td className="px-4 py-3">
                                  {professor.designation}
                              </td>
                              <td className="px-4 py-3">
                                  {professor.experience} years
                              </td>
                              <td className="px-4 py-3">
                                  <span className="inline-flex items-center gap-1">
                                      <Star className="size-3.5 fill-amber-400 text-amber-400" />
                                      {professor.rating.toFixed(1)}
                                  </span>
                              </td>
                          </tr>
                      ))}
                  </tbody>
              </table>
          </div>
      );
  return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((professor) => (
              <ProfessorCard key={professor.id} professor={professor} />
          ))}
      </div>
  );
}

function ProfessorCard({ professor }: { professor: (typeof professors)[number] }) {
  return (
      <NavLink to={'/professors/' + professor.id}>
        <article className="surface-card p-5 transition-shadow hover:shadow-[var(--shadow-lift)]">
            <div className="flex items-start gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <UserRound className="size-5" />
                </div>
                <div className="min-w-0">
                    <h3 className="truncate font-semibold">{professor.name}</h3>
                    <p className="text-xs text-muted-foreground">
                        {professor.code} · {professor.designation}
                    </p>
                </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
                {professor.department}
            </p>
            <p className="mt-2 text-sm">{professor.subjects.join(" · ")}</p>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-sm">
                <span>{professor.experience} years experience</span>
                <span className="inline-flex items-center gap-1 font-medium">
                    <Star className="size-3.5 fill-amber-400 text-amber-400" />
                    {professor.rating.toFixed(1)}
                </span>
            </div>
            <a
                href={`mailto:${professor.email}`}
                className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary"
            >
                <Mail className="size-3.5" />
                {professor.email}
            </a>
        </article>
      </NavLink>
  );
}

export default ProfessorListPage;
