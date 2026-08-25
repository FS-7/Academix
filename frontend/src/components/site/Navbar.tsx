import { Link } from "react-router";
import { GraduationCap } from "lucide-react";

const links = [
  { to: "/", label: "Home", exact: true },
  { to: "/students", label: "Student" },
  { to: "/professors", label: "Professors" },
  { to: "/office", label: "Office" },
  { to: "/principal", label: "Principal" },
] as const;

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-5 py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-lg hero-gradient text-primary-foreground">
            <GraduationCap className="size-5" />
          </span>
          <span className="font-display text-lg font-semibold leading-none">
            Meridian
            <span className="block text-[10px] font-sans uppercase tracking-[0.18em] text-muted-foreground">
              Student Management
            </span>
          </span>
        </Link>

        <ul className="ml-auto flex flex-wrap items-center gap-1 text-sm">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                activeOptions={{ exact: "exact" in l ? l.exact : false }}
                className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                activeProps={{ className: "bg-secondary text-foreground font-medium" }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
