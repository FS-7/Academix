import { Component, useState } from "react";
import { PageHeader, Pill, Section } from "../components/site/ui-bits";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../components/ui/dialog";
import { Button } from "../components/ui/button";
import { Award, BriefcaseBusiness, CheckCircle2, Edit3, GraduationCap, Icon, Mail, MapPin, Phone, Plus, School, Trash2, UserRound } from "lucide-react";
import { SocialIcon } from "react-social-icons";

import type { UserAchievement, UserCertification, UserEducation, UserProfile, UserSocials, User, UserExperience, } from "../lib/types/user-types";
import { social_platforms_data } from "../lib/data";
import type { Skill, SocialPlatforms } from "../lib/types";

const edit = (form: typeof Component, action: () => void) => {

}

const remove = (label: string, action: () => void) => {
    if (window.confirm(`Remove ${label}?`)) action()
}

// export function EditorDialog({ editor, close }: { editor: Editor; close: () => void;}) {
//     if (!editor) return null;
//     const [values, setValues] = useState<NonNullable<Editor>>(editor);
    
//     return (
//         <Dialog open onOpenChange={(open: boolean) => !open && close()}>
//             <DialogContent>
//                 <DialogHeader>
//                     <DialogTitle>{editor.title}</DialogTitle>
//                     <DialogDescription>Update this information and save your changes.</DialogDescription>
//                 </DialogHeader>
//                 { 
//                     editor.fields.map((field) => (
//                         <label className="grid gap-1.5 text-sm font-medium" key={field.name}>
//                             {field.label}
//                             <input
//                                 autoFocus
//                                 className="h-9 rounded-lg border border-border bg-background px-3 font-normal outline-none focus:border-primary"
//                                 name={field.name}
//                                 type={field.type}
//                                 value={field.value}
//                                 onChange={(event) => { 
//                                     editor.fields[editor.fields.findIndex((value) => value.name == field.name)].value = event.target.value
//                                     setValues((old_editor) => { 
//                                         return { ...old_editor, fields: editor.fields }
//                                     })
//                                 }
//                                 }
//                             />
//                         </label>  
//                     ))
//                 }
//                 <DialogFooter>
//                     <Button variant="outline" onClick={close}>Cancel</Button>
//                     <Button
//                         onClick={() => {
//                             editor.save(values);
//                             close();
//                         }}
//                     >
//                         Save changes
//                     </Button>
//                 </DialogFooter>
//             </DialogContent>
//         </Dialog>
//     );
// }

function Actions({ edit, remove }: { edit: () => void; remove?: () => void }) {
    return (
        <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" onClick={edit}>
                <Edit3 /> Edit
            </Button>
            {remove && (
                <Button
                    variant="ghost"
                    size="icon-sm"
                    className="text-destructive"
                    aria-label="Remove"
                    onClick={remove}
                >
                    <Trash2 />
                </Button>
            )}
        </div>
    );
}

export function UserDetails({ user, profile }: { user: User, profile: UserProfile }) {
    const [social_platforms, setSocialPlatforms] = useState<SocialPlatforms>(social_platforms_data)

    return (
        <>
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
                                    {profile.designation}
                                </p>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    {profile.company} · {profile.location}
                                </p>
                                <p className="mt-5 max-w-2xl text-sm leading-6 text-muted-foreground">
                                    {profile.description}
                                </p>
                            </div>
                            <Actions
                                edit={() => {}}
                            />
                        </div>
                    </div>
                    <div className="grid gap-3 pt-5 text-sm">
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
                            {profile.total_experience} experience
                        </span>
                        <span className="flex items-center gap-2 text-muted-foreground">
                            <MapPin className="size-4" />
                            {profile.location}
                        </span>
                        <div className="surface-card mt-2 flex items-center justify-between p-3">
                            <div className="flex gap-2">
                                {profile.socials.map((link: UserSocials) => (
                                    <SocialIcon key={link.label} url={link.value} className="size-2" />
                                ))}
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {}}
                            >
                                <Plus /> Add
                            </Button>
                        </div>
                    </div>
                </div>
            </Section>
        </>
    );
}

export function UserSkills({ skills }: { skills: Skill[] }) {
    return (
        <Section
            title="Skills"
            description="Areas of expertise and professional strengths."
        >
            <div className="surface-card flex flex-wrap items-center gap-2 p-5">
                {skills.map((skill: Skill, index: number) => (
                    <span
                        key={`${skill}-${index}`}
                        className="flex items-center gap-1"
                    >
                        <Pill>{skill}</Pill>
                        <Button
                            variant="ghost"
                            size="icon-xs"
                            className="text-destructive"
                            aria-label={`Remove ${skill}`}
                            onClick={() => {}}
                        >
                            <Trash2 />
                        </Button>
                    </span>
                ))}
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {}}
                >
                    <Plus /> Add
                </Button>
            </div>
        </Section>
    )
}

export function UserExperience({ experiences }: { experiences: UserExperience[] }) {
    return (
        <Section title="Experience and education">
            <div className="grid gap-5 lg:grid-cols-2">
                <div className="surface-card p-6">
                    <div className="flex items-center justify-between">
                        <h3 className="flex items-center gap-2 font-semibold">
                            <BriefcaseBusiness className="size-4 text-primary" />
                            Experience
                        </h3>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {}}
                        >
                            <Plus /> Add
                        </Button>
                    </div>
                    { experiences.map((experience) => (
                        <div key={experience.start_date} className="mt-5 flex items-center justify-between border-l border-border pl-5">
                            <div>
                                <h4 className="font-medium">
                                    { experience.designation }
                                </h4>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    { experience.company }
                                </p>
                                <p className="mt-2 text-xs text-muted-foreground">
                                    { experience.start_date } - { experience.end_date }
                                </p>
                            </div>
                            <Actions
                                edit={() => {}}
                                remove={() => {}}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    )
}

export function UserEducation({ educations }: { educations: UserEducation[] }) {
    return (
        <Section title="Education">
            <div className="surface-card p-6">
                <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-2 font-semibold">
                        <GraduationCap className="size-4 text-primary" />
                        Education
                    </h3>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {}}>
                        <Plus /> Add
                    </Button>
                </div>
                {educations.map((item: UserEducation, index: number) => (
                    <div
                        key={`${item.school}-${index}`}
                        className="mt-4 flex items-center justify-between gap-3">
                        <span className="flex gap-3">
                            <School className="size-4 text-primary" />
                            {item.school}
                        </span>
                        <Actions
                            edit={() => {}}
                            remove={() => {}}
                        />
                    </div>
                ))}
            </div>
        </Section>
    );
}

export function UserCertifications({ certifications }: { certifications: UserCertification[] }) {
    const title: string = "Certifications"
    return (
        <Section title={title}>
            <div className="surface-card p-6">
                <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-2 font-semibold">
                        <Icon className="size-4 text-primary" />
                        {title}
                    </h3>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {}}
                    >
                        <Plus /> Add
                    </Button>
                </div>
                <ul className="mt-4 space-y-3">
                    {certifications.map((item, index) => (
                        <li
                            key={`${item.title}-${index}`}
                            className="flex items-center justify-between gap-2 text-sm"
                        >
                            <span className="flex gap-2">
                                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                                {item.title}
                            </span>
                            <Actions
                                edit={() =>{}}
                                remove={() => {}}
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </Section>
    )
}

export function UserAchievements({ achievements }: { achievements: UserAchievement[] }) {
    const title: string = "Achievements"
    return (
        <Section title={title}>
            <div className="surface-card p-6">
                <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-2 font-semibold">
                        <Icon className="size-4 text-primary" />
                        {title}
                    </h3>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {}}
                    >
                        <Plus /> Add
                    </Button>
                </div>
                <ul className="mt-4 space-y-3">
                    {achievements.map((item, index) => (
                        <li
                            key={`${item.title}-${index}`}
                            className="flex items-center justify-between gap-2 text-sm"
                        >
                            <span className="flex gap-2">
                                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                                {item.title}
                            </span>
                            <Actions
                                edit={() =>{}}
                                remove={() => {}}
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </Section>
    )
}