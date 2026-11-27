import { BookOpen, Megaphone, ShieldCheck, Users } from "lucide-react";
import { PageHeader, Section, StatCard } from "../components/site/ui-bits";
import { Link } from "react-router-dom";
import type { Announcement } from "../lib/types";

function Home() {
  const announcements: Announcement[] = [
    { id: "a1", title: "Semester 6 mid-term timetable released", body: "Mid-term examinations begin on 7 September. Hall tickets can be collected from the office desk from 1 September onwards.", date: "2026-08-22", category: "Exams", priority: "High" },
    { id: "a2", title: "Face enrollment drive for new students", body: "All students who have not yet completed biometric face enrollment must report to Lab B-204 between 10:00 and 16:00.", date: "2026-08-20", category: "General", priority: "High" },
    { id: "a3", title: "Tuition fee instalment due", body: "The second instalment for the academic year is due on 31 August. Late payment attracts a 2% surcharge.", date: "2026-08-18", category: "Fees", priority: "Medium" },
    { id: "a4", title: "Annual tech symposium — call for papers", body: "Submissions for Innovate 2026 are open until 15 September across six technical tracks.", date: "2026-08-15", category: "Events", priority: "Low" },
    { id: "a5", title: "Library timings extended", body: "The central library will remain open until 22:00 on weekdays during the examination period.", date: "2026-08-12", category: "General", priority: "Low" },
  ];

  const cards = [
    {
      to: "/students",
      label: "Student",
      icon: Users,
      text: "Profiles, statistics, semester academics, face enrollment and attendance logs.",
    },
    {
      to: "/professors",
      label: "Professors",
      icon: BookOpen,
      text: "Faculty records, teaching load, subjects, departments, marks and attendance.",
    },
    {
      to: "/office",
      label: "Office",
      icon: Megaphone,
      text: "Circulars and announcements for exams, fees, events and general notices.",
    },
    {
      to: "/principal",
      label: "Principal",
      icon: ShieldCheck,
      text: "Institution-wide overview with access to every module in one dashboard.",
    },
  ] as const;

  const collegeStats = {
    students: 1440,
    professors: 77,
    departments: 4,
    subjects: 96,
    averageAttendance: 89,
    faceEnrollmentRate: 67,
    averageCgpa: 8.3,
    passRate: 92,
  };

  return (
    <div>
      <PageHeader
        eyebrow="Academic Year 2026 - 2027"
        title="Run the whole campus from one clean portal"
        description="Meridian brings student records, faculty performance, biometric attendance and office communication together in a single interface."
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/students"
            className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            Open student module
          </Link>
          <Link
            to="/principal"
            className="rounded-md border border-primary-foreground/30 px-4 py-2 text-sm font-medium transition-colors hover:bg-primary-foreground/10"
          >
            Principal overview
          </Link>
        </div>
      </PageHeader>

      <Section title="At a glance" description="Live figures across all four departments.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Students" value={collegeStats.students} hint="Enrolled this year" />
          <StatCard label="Professors" value={collegeStats.professors} hint="Full-time faculty" />
          <StatCard label="Avg attendance" value={`${collegeStats.averageAttendance}%`} hint="Last 30 days" />
          <StatCard label="Pass rate" value={`${collegeStats.passRate}%`} hint="Previous semester" />
        </div>
      </Section>

      <Section title="Modules">
        <div className="grid gap-4 sm:grid-cols-2">
          {cards.map((c) => (
            <Link key={c.to} to={c.to} className="surface-card group p-6 transition-shadow hover:shadow-[var(--shadow-lift)]">
              <c.icon className="size-6 text-primary" />
              <h3 className="mt-4 text-lg font-semibold">{c.label}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.text}</p>
              <span className="mt-4 inline-block text-sm font-medium text-primary group-hover:underline">
                Open →
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Latest from the office">
        <ul className="space-y-3">
          {announcements.slice(0, 3).map((a) => (
            <li key={a.id} className="surface-card p-4">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                {a.date} · {a.category}
              </p>
              <p className="mt-1 font-medium">{a.title}</p>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

export default Home;