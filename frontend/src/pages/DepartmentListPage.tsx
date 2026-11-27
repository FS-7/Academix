import { Building2, GraduationCap, Plus, Users, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

import { departments } from "../lib/data";
import { PageHeader, Section } from "../components/site/ui-bits";

function DepartmentListPage() {
  const [departmentRecords, setDepartmentRecords] = useState(departments);
  const [showForm, setShowForm] = useState(false);
  const totalStudents = departmentRecords.reduce((total, department) => total + department.students, 0);
  const totalProfessors = departmentRecords.reduce((total, department) => total + department.professors, 0);

  return (
    <div>
      <PageHeader
        eyebrow="Academic structure"
        title="Departments"
        description="Browse every department, its leadership, and the students and professors it supports."
      />

      <Section title="Department directory" description={departmentRecords.length + " departments across the institution."}>
        <div className="mb-5 flex justify-end"><button type="button" onClick={() => setShowForm((value) => !value)} className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground">{showForm ? <X className="size-4" /> : <Plus className="size-4" />}{showForm ? "Close form" : "Add department"}</button></div>
        {showForm ? <DepartmentForm onSubmit={(department) => { setDepartmentRecords((records) => [...records, department]); setShowForm(false); }} /> : null}
        <div className="grid gap-4 sm:grid-cols-2">
          {departmentRecords.map((department) => (
            <Link
              key={department.code}
              to={"/departments/" + department.code.toLowerCase()}
              className="surface-card group p-5 transition-shadow hover:shadow-[var(--shadow-lift)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Building2 className="size-5" aria-hidden="true" />
                </div>
                <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                  {department.code}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold group-hover:text-primary">{department.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">Headed by {department.head}</p>
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border pt-4 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="size-4" aria-hidden="true" />
                  <span><strong className="text-foreground">{department.students}</strong> students</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <GraduationCap className="size-4" aria-hidden="true" />
                  <span><strong className="text-foreground">{department.professors}</strong> professors</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Institution totals" description="Combined figures from all departments.">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="surface-card p-5">
            <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Students</p>
            <p className="mt-2 text-3xl font-semibold">{totalStudents}</p>
          </div>
          <div className="surface-card p-5">
            <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Professors</p>
            <p className="mt-2 text-3xl font-semibold">{totalProfessors}</p>
          </div>
        </div>
      </Section>
    </div>
  );
}

function DepartmentForm({ onSubmit }: { onSubmit: (department: { code: string; name: string; head: string; }) => void }) {
  const [form, setForm] = useState({ code: "", name: "", head: ""});
  const update = (key: string, value: string) => setForm((current) => ({ ...current, [key]: value }));
  return (
      <form
          onSubmit={(event) => {
              event.preventDefault();
              onSubmit({
                  ...form
              });
          }}
          className="surface-card mb-5 grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-5"
      >
          <h3 className="sm:col-span-2 lg:col-span-5 font-semibold">
              Add department
          </h3>
          {(
              [
                  ["code", "Department code"],
                  ["name", "Department name"],
                  ["head", "Department head"],
              ] as const
          ).map(([key, label]) => (
              <input
                  key={key}
                  required
                  value={form[key]}
                  onChange={(event) => update(key, event.target.value)}
                  placeholder={label}
                  className="h-9 rounded-md border border-border bg-background px-3 text-sm"
              />
          ))}
          <button className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground sm:col-span-2 lg:col-span-5">
              Save department
          </button>
      </form>
  );
}

export default DepartmentListPage;
