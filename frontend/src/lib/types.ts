export type User = {
  user_id: string;
  name: string;
  email: string;
  phone: string;
}

type Social = {
  label: "GitHub";
  value: "github.com/meerakrishnan";
  href: "https://github.com";
  icon: 'Github';
}

type Experience = {
  company: string;
  designation: string;
  experience: string;
  start_date: Date;
  end_date: Date;
  description: string;
}

type Education = {
  degree: "M.Tech. in Computer Science";
  school: "IIT Madras";
  year: "2006";
}

export type Profile = {
  user_id: string;
  designation: string;
  company: string;
  description: string;
  location: string;
  socials: Social[];
  experience: Experience[];
  education: Education[];
  certifications: string[];
  achievements: string[];
  skills: string[];
}

export type Student = {
  user_id: string;
  roll: string;
  department: string;
  year: number;
  semester: number;
  cgpa: number;
  attendance: number;
  faceEnrolled: boolean;
};

export type SemesterRecord = {
  semester: number;
  sgpa: number;
  credits: number;
  status: "Completed" | "Ongoing";
  subjects: { code: string; name: string; grade: string; marks: number }[];
};

export type AttendanceEntry = {
  date: string;
  subject: string;
  status: "Present" | "Absent" | "Late";
  method: "Face Scan" | "Manual";
  time: string;
};

export type Professor = {
  id: string;
  code: string;
  name: string;
  department: string;
  designation: string;
  experience: number;
  rating: number;
  subjects: string[];
  email: string;
};

export type Subject = {
  code: string;
  name: string;
  department: string;
  credits: number;
  semester: number;
  professor: string;
  passRate: number;
};

export type Department = {
  code: string;
  name: string;
  head: string;
  professors: number;
  students: number;
};

export type MarkRow = {
  roll: string;
  name: string;
  subject: string;
  internal: number;
  external: number;
  grade: string;
};

export type Announcement = {
    id: string;
    title: string;
    body: string;
    date: string;
    category: "Exams" | "Events" | "Fees" | "General";
    priority: "High" | "Medium" | "Low";
};