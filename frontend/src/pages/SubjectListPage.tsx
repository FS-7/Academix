import { useState, type FormEvent, type ReactNode } from "react";
import { BookOpen, Plus } from "lucide-react";

import { PageHeader, Section } from "../components/site/ui-bits";
import { departments, professors, subjects as initialSubjects } from "../lib/data";
import type { Subject } from "../lib/types";

const fieldClass = "h-9 w-full rounded-md border border-border bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring";

function SubjectListPage() {
  const [subjectList, setSubjectList] = useState<Subject[]>(initialSubjects);

  return (
    <div>
      <PageHeader eyebrow="Academic structure" title="Subjects" description="Manage the subjects offered across each department." />
      <SubjectCreateForm func={setSubjectList}/>
      <Section title="Subject catalogue" description={subjectList.length + " subjects available"}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subjectList.map((subject) => (
            <article key={subject.code} className="surface-card p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><BookOpen className="size-5" /></div>
                <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium">{subject.code}</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold">{subject.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{subject.department} · Semester {subject.semester}</p>
              <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
                <p><span className="text-muted-foreground">Professor:</span> {subject.professor}</p>
                <p><span className="text-muted-foreground">Credits:</span> {subject.credits}</p>
                <p><span className="text-muted-foreground">Pass rate:</span> {subject.passRate}%</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}

function SubjectCreateForm({ func }) {
  const [form, setForm] = useState({ code: "", name: "", department: departments[0]?.name ?? "", credits: "3", semester: "1", professor: professors[0]?.name ?? "" });

  const updateField = (field: keyof typeof form, value: string) => setForm((current) => ({ ...current, [field]: value }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const newSubject: Subject = {
      code: form.code.trim().toUpperCase(),
      name: form.name.trim(),
      department: form.department,
      credits: Number(form.credits),
      semester: Number(form.semester),
      professor: form.professor,
    };
    func.setSubjectList((current: Subject) => [newSubject, ...current]);
    setForm({ code: "", name: "", department: departments[0]?.name ?? "", credits: "3", semester: "1", professor: professors[0]?.name ?? "", passRate: "0" });
  };

  return <Section title="Create a subject" description="Add a subject to the academic catalogue.">
    <form onSubmit={handleSubmit} className="surface-card grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
      <Field label="Subject code"><input required value={form.code} onChange={(event) => updateField("code", event.target.value)} placeholder="e.g. CS604" className={fieldClass} /></Field>
      <Field label="Subject name"><input required value={form.name} onChange={(event) => updateField("name", event.target.value)} placeholder="e.g. Web Engineering" className={fieldClass} /></Field>
      <Field label="Department"><select value={form.department} onChange={(event) => updateField("department", event.target.value)} className={fieldClass}>{departments.map((department) => <option key={department.code}>{department.name}</option>)}</select></Field>
      <Field label="Professor"><select value={form.professor} onChange={(event) => updateField("professor", event.target.value)} className={fieldClass}>{professors.map((professor) => <option key={professor.id}>{professor.name}</option>)}</select></Field>
      <Field label="Credits"><input required min="1" max="10" type="number" value={form.credits} onChange={(event) => updateField("credits", event.target.value)} className={fieldClass} /></Field>
      <Field label="Semester"><input required min="1" max="8" type="number" value={form.semester} onChange={(event) => updateField("semester", event.target.value)} className={fieldClass} /></Field>
      <Field label="Pass rate (%)"><input min="0" max="100" type="number" value={form.passRate} onChange={(event) => updateField("passRate", event.target.value)} className={fieldClass} /></Field>
      <div className="flex items-end"><button type="submit" className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"><Plus className="size-4" /> Add subject</button></div>
    </form>
  </Section>
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="space-y-2 text-sm font-medium"><span>{label}</span>{children}</label>;
}

export default SubjectListPage;
