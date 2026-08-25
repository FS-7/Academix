import { Link } from "react-router";
import { BrowserRouter, Routes, Route, NavLink, Outlet, Navigate } from 'react-router-dom';
import { Users, BookOpen, Megaphone, ShieldCheck } from "lucide-react";
import { PageHeader, Section, StatCard } from "./components/site/ui-bits";
import { collegeStats, announcements } from "./lib/data";

const Student = () => <h2>Student Overview</h2>;
const StudentAcademic = () => <h2>Student Academic Details</h2>;
const StudentStatistics = () => <h2>Student Statistics</h2>;
const Professors = () => <h2>Professors Directory</h2>;
const ProfessorStatistics = () => <h2>Professor Statistics</h2>;
const Subjects = () => <h2>Subjects</h2>;
const Departments = () => <h2>Departments</h2>;
const Sessions = () => <h2>Class Sessions</h2>;
const Attendance = () => <h2>Attendance Records</h2>;
const NotFound = () => <h2>404 - Page Not Found</h2>;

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

function Home() {
  return (
    <div>
      <PageHeader
        eyebrow="Academic Year 2026 – 2027"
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

const Layout = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <nav style={{ display: 'flex', flexDirection: 'row', gap: '0.5rem' }}>
        <NavLink to="/students" end style={navLinkStyle}>Students</NavLink>
        <NavLink to="/students/academic" style={navLinkStyle}>Student Academic</NavLink>
        <NavLink to="/students/statistics" style={navLinkStyle}>Student Statistics</NavLink>
        <NavLink to="/professors" end style={navLinkStyle}>Professors</NavLink>
        <NavLink to="/professors/statistics" style={navLinkStyle}>Professor Statistics</NavLink>
        <NavLink to="/subjects" style={navLinkStyle}>Subjects</NavLink>
        <NavLink to="/departments" style={navLinkStyle}>Departments</NavLink>
        <NavLink to="/sessions" style={navLinkStyle}>Sessions</NavLink>
        <NavLink to="/attendance" style={navLinkStyle}>Attendance</NavLink>
      </nav>
      
      <main style={{ flex: 1, padding: '2rem' }}>
        <Outlet />
      </main>
    </div>
  );
};

const navLinkStyle = ({ isActive }) => ({
  textDecoration: 'none',
  padding: '0.5rem 0.75rem',
  borderRadius: '4px',
  color: isActive ? '#fff' : '#27272a',
  backgroundColor: isActive ? '#2563eb' : 'transparent',
  fontWeight: isActive ? '600' : 'normal'
});

function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}>
          <Route index element={<Navigate to="/students" replace />} />
          
          <Route path="students" element={<Student />} />
          <Route path="students/academic" element={<StudentAcademic />} />
          <Route path="students/statistics" element={<StudentStatistics />} />
          
          <Route path="professors" element={<Professors />} />
          <Route path="professors/statistics" element={<ProfessorStatistics />} />
          
          <Route path="subjects" element={<Subjects />} />
          <Route path="departments" element={<Departments />} />
          <Route path="sessions" element={<Sessions />} />
          <Route path="attendance" element={<Attendance />} />
          
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
