import type { Announcement, AttendanceEntry, Department, MarkRow, Professor, SemesterRecord, SocialPlatforms, Student, Subject } from "./types";
import type { User, UserProfile } from '../lib/types/user-types'

export const user_data: User = {
  user_id: "USER_001",
  name: "Dr. Meera Krishnan",
  email: "meera.k@campus.edu",
  phone: "+91 98765 43210",
}

export const profile_data: UserProfile = {
  user_id: "USER_001",
  total_experience: "18 Years",
  description: "Computer science educator and researcher focused on machine learning, algorithms, and building practical learning experiences for the next generation of engineers.",
  designation: "Professor of Computer Science",
  company: "Academix University",
  location: "Bengaluru, India",
  experiences: [{
    company: "Academix University",
    designation: "Professor of Computer Science",
    start_date: "StartDate",
    end_date: "EndDate",
    description: "JobDescription",
    experience: ""
  }],
  socials: [
    { label: 'Github', value: "https://github.com" },
    { label: 'Linkedin', value: "https://linkedin.com" },
  ],
  skills: ["Machine Learning", "Algorithms", "Python", "Data Science", "Research", "Academic Leadership"],
  education: [
    { degree: "Ph.D. in Computer Science", school: "Indian Institute of Science", year: "2010" },
    { degree: "M.Tech. in Computer Science", school: "IIT Madras", year: "2006" },
  ],
  certifications: [
    {
      title: "AWS Certified Machine Learning – Specialty",
      description: "",
      date: "2020"
    },
    {
      title: "NPTEL Faculty Development Program",
      description: "CertificateNPTEL",
      date: "2021"
    },
    {
      title: "Google Professional Data Engineer",
      description: "CertificateGPDE",
      date: "2018"
    }, 
  ],
  achievements: [
    {
      title: "Published 28 peer-reviewed research papers",
      description: "Ach001",
      date: "2018"
    }, 
    {
      title: "Recipient of the 2024 Excellence in Teaching Award",
      description: "Ach002",
      date: "2019"
    }, 
    {
      title: "Mentored 12 national hackathon finalist teams",
      description: "Ach003",
      date: "2020"
    }],
};

export const users_data: User[] = [
  { user_id: "s1", name: "Aarav Mehta", email: "aarav.mehta@campus.edu", phone: "" },
  { user_id: "s2", name: "Diya Sharma", email: "diya.sharma@campus.edu", phone: "" },
  { user_id: "s3", name: "Rohan Iyer", email: "rohan.iyer@campus.edu", phone: "" },
  { user_id: "s4", name: "Sara Khan", email: "sara.khan@campus.edu", phone: "" },
  { user_id: "s5", name: "Kabir Nair", email: "kabir.nair@campus.edu", phone: "" },
  { user_id: "s6", name: "Ishita Rao", email: "ishita.rao@campus.edu", phone: "" },
]

export const social_platforms_data: SocialPlatforms = ["Github", "LinkedIn", "Leetcode"]

export const students_data: Student[] = [
  { user_id: "s1", roll: "CS21-001", department: "Computer Science", year: 3, semester: 6, cgpa: 8.9, attendance: 94, faceEnrolled: true },
  { user_id: "s2", roll: "CS21-002", department: "Computer Science", year: 3, semester: 6, cgpa: 9.4, attendance: 97, faceEnrolled: true },
  { user_id: "s3", roll: "EC21-014", department: "Electronics", year: 3, semester: 6, cgpa: 7.6, attendance: 81, faceEnrolled: false },
  { user_id: "s4", roll: "ME20-031", department: "Mechanical", year: 4, semester: 8, cgpa: 8.1, attendance: 88, faceEnrolled: true },
  { user_id: "s5", roll: "CV22-007", department: "Civil", year: 2, semester: 4, cgpa: 7.2, attendance: 73, faceEnrolled: false },
  { user_id: "s6", roll: "CS22-045", department: "Computer Science", year: 2, semester: 4, cgpa: 8.6, attendance: 91, faceEnrolled: true },
];

export const semesterRecords: SemesterRecord[] = [
  {
    semester: 1, sgpa: 8.4, credits: 22, status: "Completed",
    subjects: [
      { code: "MA101", name: "Engineering Mathematics I", grade: "A", marks: 84 },
      { code: "PH102", name: "Applied Physics", grade: "A-", marks: 79 },
      { code: "CS103", name: "Programming Fundamentals", grade: "A+", marks: 92 },
    ],
  },
  {
    semester: 2, sgpa: 8.7, credits: 23, status: "Completed",
    subjects: [
      { code: "MA201", name: "Engineering Mathematics II", grade: "A", marks: 86 },
      { code: "CS202", name: "Data Structures", grade: "A+", marks: 94 },
      { code: "EE203", name: "Basic Electrical Engineering", grade: "B+", marks: 74 },
    ],
  },
  {
    semester: 3, sgpa: 9.0, credits: 24, status: "Completed",
    subjects: [
      { code: "CS301", name: "Algorithms", grade: "A+", marks: 95 },
      { code: "CS302", name: "Computer Organization", grade: "A", marks: 88 },
      { code: "MA303", name: "Discrete Mathematics", grade: "A", marks: 85 },
    ],
  },
  {
    semester: 4, sgpa: 8.8, credits: 24, status: "Completed",
    subjects: [
      { code: "CS401", name: "Operating Systems", grade: "A", marks: 87 },
      { code: "CS402", name: "Database Systems", grade: "A+", marks: 93 },
      { code: "CS403", name: "Theory of Computation", grade: "B+", marks: 76 },
    ],
  },
  {
    semester: 5, sgpa: 9.1, credits: 23, status: "Completed",
    subjects: [
      { code: "CS501", name: "Computer Networks", grade: "A+", marks: 91 },
      { code: "CS502", name: "Software Engineering", grade: "A", marks: 89 },
      { code: "CS503", name: "Machine Learning", grade: "A+", marks: 96 },
    ],
  },
  {
    semester: 6, sgpa: 0, credits: 22, status: "Ongoing",
    subjects: [
      { code: "CS601", name: "Distributed Systems", grade: "—", marks: 0 },
      { code: "CS602", name: "Compiler Design", grade: "—", marks: 0 },
      { code: "CS603", name: "Cloud Computing", grade: "—", marks: 0 },
    ],
  },
];

export const attendanceLog: AttendanceEntry[] = [
  { date: "2026-08-21", subject: "Distributed Systems", status: "Present", method: "Face Scan", time: "09:02" },
  { date: "2026-08-21", subject: "Compiler Design", status: "Present", method: "Face Scan", time: "11:01" },
  { date: "2026-08-20", subject: "Cloud Computing", status: "Late", method: "Face Scan", time: "10:14" },
  { date: "2026-08-20", subject: "Distributed Systems", status: "Present", method: "Manual", time: "09:00" },
  { date: "2026-08-19", subject: "Compiler Design", status: "Absent", method: "Manual", time: "—" },
  { date: "2026-08-19", subject: "Cloud Computing", status: "Present", method: "Face Scan", time: "10:03" },
  { date: "2026-08-18", subject: "Distributed Systems", status: "Present", method: "Face Scan", time: "08:58" },
];

export const professors: Professor[] = [
  { id: "p1", code: "PROF-101", name: "Dr. Meera Krishnan", department: "Computer Science", designation: "Professor", experience: 18, rating: 4.8, subjects: ["Machine Learning", "Algorithms"], email: "meera.k@campus.edu" },
  { id: "p2", code: "PROF-102", name: "Dr. Anil Verma", department: "Computer Science", designation: "Associate Professor", experience: 11, rating: 4.4, subjects: ["Operating Systems", "Compiler Design"], email: "anil.v@campus.edu" },
  { id: "p3", code: "PROF-203", name: "Dr. Fatima Sheikh", department: "Electronics", designation: "Assistant Professor", experience: 7, rating: 4.6, subjects: ["Digital Circuits", "VLSI Design"], email: "fatima.s@campus.edu" },
  { id: "p4", code: "PROF-304", name: "Dr. Vikram Joshi", department: "Mechanical", designation: "Professor", experience: 21, rating: 4.2, subjects: ["Thermodynamics"], email: "vikram.j@campus.edu" },
];

export const subjects: Subject[] = [
  { code: "CS503", name: "Machine Learning", department: "Computer Science", credits: 4, semester: 5, professor: "Dr. Meera Krishnan", passRate: 96 },
  { code: "CS301", name: "Algorithms", department: "Computer Science", credits: 4, semester: 3, professor: "Dr. Meera Krishnan", passRate: 91 },
  { code: "CS401", name: "Operating Systems", department: "Computer Science", credits: 3, semester: 4, professor: "Dr. Anil Verma", passRate: 88 },
  { code: "CS602", name: "Compiler Design", department: "Computer Science", credits: 4, semester: 6, professor: "Dr. Anil Verma", passRate: 82 },
  { code: "EC210", name: "Digital Circuits", department: "Electronics", credits: 3, semester: 2, professor: "Dr. Fatima Sheikh", passRate: 90 },
  { code: "ME320", name: "Thermodynamics", department: "Mechanical", credits: 4, semester: 3, professor: "Dr. Vikram Joshi", passRate: 79 },
];

export const departments: Department[] = [
  { code: "CSE", name: "Computer Science", head: "Dr. Meera Krishnan", professors: 24, students: 480 },
  { code: "ECE", name: "Electronics", head: "Dr. Fatima Sheikh", professors: 18, students: 320 },
  { code: "MECH", name: "Mechanical", head: "Dr. Vikram Joshi", professors: 20, students: 360 },
  { code: "CIVIL", name: "Civil", head: "Dr. Sunita Bose", professors: 15, students: 280 },
];

export const marks: MarkRow[] = [
  { roll: "CS21-001", name: "Aarav Mehta", subject: "Machine Learning", internal: 28, external: 68, grade: "A+" },
  { roll: "CS21-002", name: "Diya Sharma", subject: "Machine Learning", internal: 30, external: 71, grade: "A+" },
  { roll: "CS21-001", name: "Aarav Mehta", subject: "Compiler Design", internal: 24, external: 55, grade: "B+" },
  { roll: "CS21-002", name: "Diya Sharma", subject: "Compiler Design", internal: 27, external: 63, grade: "A" },
  { roll: "EC21-014", name: "Rohan Iyer", subject: "Digital Circuits", internal: 21, external: 49, grade: "B" },
  { roll: "ME20-031", name: "Sara Khan", subject: "Thermodynamics", internal: 25, external: 58, grade: "A-" },
];

export const announcements: Announcement[] = [
  { id: "a1", title: "Semester 6 mid-term timetable released", body: "Mid-term examinations begin on 7 September. Hall tickets can be collected from the office desk from 1 September onwards.", date: "2026-08-22", category: "Exams", priority: "High" },
  { id: "a2", title: "Face enrollment drive for new students", body: "All students who have not yet completed biometric face enrollment must report to Lab B-204 between 10:00 and 16:00.", date: "2026-08-20", category: "General", priority: "High" },
  { id: "a3", title: "Tuition fee instalment due", body: "The second instalment for the academic year is due on 31 August. Late payment attracts a 2% surcharge.", date: "2026-08-18", category: "Fees", priority: "Medium" },
  { id: "a4", title: "Annual tech symposium — call for papers", body: "Submissions for Innovate 2026 are open until 15 September across six technical tracks.", date: "2026-08-15", category: "Events", priority: "Low" },
  { id: "a5", title: "Library timings extended", body: "The central library will remain open until 22:00 on weekdays during the examination period.", date: "2026-08-12", category: "General", priority: "Low" },
];

export const collegeStats = {
  students: 1440,
  professors: 77,
  departments: 4,
  subjects: 96,
  averageAttendance: 89,
  faceEnrollmentRate: 67,
  averageCgpa: 8.3,
  passRate: 92,
};
