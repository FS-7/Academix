import { useMemo, useState } from "react";
import { Grid2X2, List, Plus, Search, UserRound, X } from "lucide-react";
import { Link } from "react-router-dom";

import { PageHeader, Section } from "../components/site/ui-bits";
import { students_data, users_data } from "../lib/data";

type ViewMode = "cards" | "list";

function StudentListPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("cards");
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All departments");
  const [year, setYear] = useState("All years");
  const [showForm, setShowForm] = useState(false);

  // Fetch Data
  const [studentRecords, setStudentRecords] = useState(() => students_data.map((student) => ({ ...student, name: users_data.find((user) => user.user_id === student.user_id)?.name ?? "", email: users_data.find((user) => user.user_id === student.user_id)?.email ?? "" })));

  // Fetch Filter Values 
  const departments = [...new Set(studentRecords.map((student) => student.department))].sort();
  const years = ['All years', 'Not Enrolled', '1st Year', '2nd Year', '3rd Year', 'Passed Out']
  //const years = [...new Set(studentRecords.map((student) => student.year))].sort((a, b) => a - b);
  
  // Filters
  const filteredStudents = useMemo(() => {
    const search = query.trim().toLowerCase();
    return studentRecords.filter((student) => {
      const matchesSearch = !search || [student.name, student.roll, student.email, student.department]
        .some((value) => value.toLowerCase().includes(search));
      return matchesSearch &&
        (department === "All departments" || student.department === department) &&
        (year === "All years" || student.year === Number(year));
    });
  }, [department, query, studentRecords, year]);

  return (
      <div>
          <PageHeader
              eyebrow="Student module"
              title="Students"
              description="Search and browse student records across every department."
          />
          <Section
              title="Student directory"
              description={filteredStudents.length + " students shown"}
          >
              <div className="mb-5 flex justify-end">
                  <button
                      type="button"
                      onClick={() => setShowForm((value) => !value)}
                      className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground"
                  >
                      {showForm ? (
                          <X className="size-4" />
                      ) : (
                          <Plus className="size-4" />
                      )}
                      {showForm ? "Close form" : "Add student"}
                  </button>
              </div>
              {showForm ? (
                  <StudentForm
                      departments={departments}
                      onSubmit={(student) => {
                          setStudentRecords((records) => [
                              ...records,
                              { ...student, user_id: `s${Date.now()}` },
                          ]);
                          setShowForm(false);
                      }}
                  />
              ) : null}
              <div className="surface-card mb-5 flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
                  <div className="relative min-w-0 flex-1">
                      <Search
                          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                          aria-hidden="true"
                      />
                      <input
                          value={query}
                          onChange={(event) => setQuery(event.target.value)}
                          placeholder="Search by name, roll number, email..."
                          aria-label="Search students"
                          className="h-9 w-full rounded-md border border-border bg-background pl-9 pr-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                      />
                  </div>
                  <select
                      value={department}
                      onChange={(event) => setDepartment(event.target.value)}
                      aria-label="Filter by department"
                      className="h-9 rounded-md border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                      <option>All departments</option>
                      {departments.map((item) => (
                          <option key={item}>{item}</option>
                      ))}
                  </select>
                  <select
                      value={year}
                      onChange={(event) => setYear(event.target.value)}
                      aria-label="Filter by year"
                      className="h-9 rounded-md border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                      {years.map((item) => (
                          <option key={item} value={item}>
                              {item}
                          </option>
                      ))}
                  </select>
                  <div
                      className="flex rounded-md border border-border p-0.5"
                      aria-label="View mode"
                  >
                      <button
                          type="button"
                          onClick={() => setViewMode("cards")}
                          aria-label="Card view"
                          aria-pressed={viewMode === "cards"}
                          className={
                              "rounded px-2 py-1.5 " +
                              (viewMode === "cards"
                                  ? "bg-secondary text-foreground"
                                  : "text-muted-foreground")
                          }
                      >
                          <Grid2X2 className="size-4" />
                      </button>
                      <button
                          type="button"
                          onClick={() => setViewMode("list")}
                          aria-label="List view"
                          aria-pressed={viewMode === "list"}
                          className={
                              "rounded px-2 py-1.5 " +
                              (viewMode === "list"
                                  ? "bg-secondary text-foreground"
                                  : "text-muted-foreground")
                          }
                      >
                          <List className="size-4" />
                      </button>
                  </div>
              </div>
              {filteredStudents.length === 0 ? (
                  <div className="surface-card p-10 text-center text-sm text-muted-foreground">
                      No students match the selected filters.
                  </div>
              ) : viewMode === "cards" ? (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {filteredStudents.map((student) => (
                          <StudentCard
                              key={student.user_id}
                              student={student}
                          />
                      ))}
                  </div>
              ) : (
                  <div className="surface-card overflow-x-auto">
                      <table className="w-full min-w-[700px] text-sm">
                          <thead>
                              <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                                  <th className="px-4 py-3 font-medium">
                                      Student
                                  </th>
                                  <th className="px-4 py-3 font-medium">
                                      Department
                                  </th>
                                  <th className="px-4 py-3 font-medium">
                                      Year
                                  </th>
                                  <th className="px-4 py-3 font-medium">
                                      CGPA
                                  </th>
                                  <th className="px-4 py-3 font-medium">
                                      Attendance
                                  </th>
                              </tr>
                          </thead>
                          <tbody className="divide-y divide-border">
                              {filteredStudents.map((student) => (
                                  <tr
                                      key={student.user_id}
                                      className="hover:bg-muted/40"
                                  >
                                      <td className="px-4 py-3">
                                          <Link
                                              to={
                                                  "/students/" + student.user_id
                                              }
                                              className="font-medium hover:text-primary hover:underline"
                                          >
                                              {student.name}
                                          </Link>
                                          <p className="text-xs text-muted-foreground">
                                              {student.roll}
                                          </p>
                                      </td>
                                      <td className="px-4 py-3">
                                          {student.department}
                                      </td>
                                      <td className="px-4 py-3">
                                          Year {student.year}
                                      </td>
                                      <td className="px-4 py-3 font-medium">
                                          {student.cgpa.toFixed(1)}
                                      </td>
                                      <td className="px-4 py-3">
                                          {student.attendance}%
                                      </td>
                                  </tr>
                              ))}
                          </tbody>
                      </table>
                  </div>
              )}
          </Section>
      </div>
  );
}

function StudentForm({ departments, onSubmit }: { departments: string[]; onSubmit: (student: { name: string; email: string; roll: string; department: string; }) => void }) {
  const [form, setForm] = useState({
      name: "",
      email: "",
      roll: "",
      department: departments[0] ?? "",
  });
  const update = (key: string, value: string) =>
      setForm((current) => ({ ...current, [key]: value }));
  return (
      <form
          onSubmit={(event) => {
              event.preventDefault();
              onSubmit({
                  ...form,
              });
          }}
          className="surface-card mb-5 grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-4"
      >
          <h3 className="sm:col-span-2 lg:col-span-4 font-semibold">
              Add student
          </h3>
          {(
              [
                  ["name", "Full name"],
                  ["email", "Email"],
                  ["roll", "Roll number"],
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
          <select
              value={form.department}
              onChange={(event) => update("department", event.target.value)}
              className="h-9 rounded-md border border-border bg-background px-3 text-sm"
          >
              {departments.map((item) => (
                  <option key={item}>{item}</option>
              ))}
          </select>
          <button className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground sm:col-span-2 lg:col-span-4">
              Save student
          </button>
      </form>
  );
}

function StudentCard({ student }: { student: (typeof students)[number] & { name: string; email: string } }) {
    return (
        <Link
            to={"/students/" + student.user_id}
            className="surface-card group p-5 transition-shadow hover:shadow-[var(--shadow-lift)]"
        >
            <div className="flex items-start gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <UserRound className="size-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                    <h3 className="truncate font-semibold group-hover:text-primary">
                        {student.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                        {student.roll}
                    </p>
                </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
                {student.department} · Year {student.year}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4 text-sm">
                <div>
                    <p className="text-xs text-muted-foreground">CGPA</p>
                    <p className="mt-1 font-semibold">
                        {student.cgpa.toFixed(1)}
                    </p>
                </div>
                <div>
                    <p className="text-xs text-muted-foreground">Attendance</p>
                    <p className="mt-1 font-semibold">{student.attendance}%</p>
                </div>
            </div>
        </Link>
    );
}

export default StudentListPage;
