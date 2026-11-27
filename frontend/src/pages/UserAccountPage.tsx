import { Award, BriefcaseBusiness, CalendarDays, CheckCircle2, GraduationCap, Mail, MapPin, Phone, School, UserRound } from "lucide-react";
import { PageHeader, Pill, Section } from "../components/site/ui-bits";
import { user } from "../lib/data";

function UserAccountPage() {
  return (
      <div>
          <PageHeader
              eyebrow="Account"
              title="User profile"
              description="View your personal details, professional background, and achievements."
          />
          <Section
              title="User details"
              description="Your profile information shared across the campus platform."
          >
              <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
                  <div className="surface-card p-6">
                      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                          <div className="flex size-20 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                              <UserRound className="size-9" />
                          </div>
                          <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                  <h2 className="text-2xl font-semibold">
                                      {user.name}
                                  </h2>
                                  <Pill tone="good">Active</Pill>
                              </div>
                              <p className="mt-1 text-muted-foreground">
                                  {user.designation}
                              </p>
                              <p className="mt-1 text-sm text-muted-foreground">
                                  {user.company} · {user.location}
                              </p>
                              <p className="mt-5 max-w-2xl text-sm leading-6 text-muted-foreground">
                                  {user.description}
                              </p>
                          </div>
                      </div>
                      <div className="mt-6 grid gap-3 border-t border-border pt-5 text-sm sm:grid-cols-2">
                          <a
                              className="flex items-center gap-2 text-muted-foreground hover:text-primary"
                              href={`mailto:${user.email}`}
                          >
                              <Mail className="size-4" />
                              {user.email}
                          </a>
                          <a
                              className="flex items-center gap-2 text-muted-foreground hover:text-primary"
                              href={`tel:${user.phone}`}
                          >
                              <Phone className="size-4" />
                              {user.phone}
                          </a>
                          <span className="flex items-center gap-2 text-muted-foreground">
                              <BriefcaseBusiness className="size-4" />
                              {user.experience} experience
                          </span>
                          <span className="flex items-center gap-2 text-muted-foreground">
                              <MapPin className="size-4" />
                              {user.location}
                          </span>
                      </div>
                  </div>
                  <div className="surface-card p-6">
                      <h3 className="font-semibold">Socials</h3>
                      <div className="mt-4 space-y-3 flex flex-row">
                          {user.socials.map(
                              ({ href, icon: Icon }) => (
                                  <a
                                      key={href}
                                      href={href}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="flex items-center gap-3 rounded-lg border border-border p-3 mx-2 text-sm transition-colors hover:bg-muted/50"
                                  >
                                      <Icon className="size-5" />
                                  </a>
                              ),
                          )}
                      </div>
                  </div>
              </div>
          </Section>
          <Section
              title="Skills"
              description="Areas of expertise and professional strengths."
          >
              <div className="surface-card flex flex-wrap gap-2 p-5">
                  {user.skills.map((skill) => (
                      <Pill key={skill}>{skill}</Pill>
                  ))}
              </div>
          </Section>
          <Section title="Experience and education">
              <div className="grid gap-5 lg:grid-cols-2">
                  <div className="surface-card p-6">
                      <h3 className="flex items-center gap-2 font-semibold">
                          <BriefcaseBusiness className="size-4 text-primary" />
                          Experience
                      </h3>
                      <div className="mt-5 border-l border-border pl-5">
                          <div className="relative">
                              <span className="absolute -left-[1.58rem] top-1 size-2 rounded-full bg-primary" />
                              <h4 className="font-medium">
                                  Professor of Computer Science
                              </h4>
                              <p className="mt-1 text-sm text-muted-foreground">
                                  {user.company}
                              </p>
                              <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                                  <CalendarDays className="size-3.5" />
                                  2008 — Present
                              </p>
                              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                                  Leading undergraduate and postgraduate
                                  courses, faculty research initiatives, and
                                  department-wide academic programs.
                              </p>
                          </div>
                      </div>
                  </div>
              </div>
          </Section>
          <Section title="Education">
              <div className="grid gap-5 lg:grid-cols-2">
                  <div className="surface-card p-6">
                      <h3 className="flex items-center gap-2 font-semibold">
                          <GraduationCap className="size-4 text-primary" />
                          Education
                      </h3>
                      <div className="mt-4 space-y-5">
                          {user.education.map((item) => (
                              <div key={item.degree} className="flex gap-3">
                                  <School className="mt-0.5 size-4 shrink-0 text-primary" />
                                  <div>
                                      <h4 className="text-sm font-medium">
                                          {item.degree}
                                      </h4>
                                      <p className="mt-1 text-sm text-muted-foreground">
                                          {item.school}
                                      </p>
                                      <p className="mt-1 text-xs text-muted-foreground">
                                          {item.year}
                                      </p>
                                  </div>
                              </div>
                          ))}
                      </div>
                  </div>
              </div>
          </Section>
          <Section title="Certifications and achievements">
              <div className="grid gap-5 lg:grid-cols-2">
                  <div className="surface-card p-6">
                      <h3 className="flex items-center gap-2 font-semibold">
                          <Award className="size-4 text-primary" />
                          Certifications
                      </h3>
                      <ul className="mt-4 space-y-3">
                          {user.certifications.map((item) => (
                              <li key={item} className="flex gap-2 text-sm">
                                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                                  {item}
                              </li>
                          ))}
                      </ul>
                  </div>
                  <div className="surface-card p-6">
                      <h3 className="flex items-center gap-2 font-semibold">
                          <Award className="size-4 text-primary" />
                          Achievements
                      </h3>
                      <ul className="mt-4 space-y-3">
                          {user.achievements.map((item) => (
                              <li key={item} className="flex gap-2 text-sm">
                                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                                  {item}
                              </li>
                          ))}
                      </ul>
                  </div>
              </div>
          </Section>
      </div>
  );
}

export default UserAccountPage;
