export type User = {
  user_id: string;
  name: string;
  email: string;
  phone: string;
}

export type UserProfile = {
  user_id: string;
  description: string;
  location: string;
  socials: UserSocials[];
  designation: string;
  company: string;
  total_experience: string;
  experiences: UserExperience[];
  education: UserEducation[];
  certifications: UserCertification[];
  achievements: UserAchievement[];
  skills: string[];
}

export type UserSocials = {
  label: string;
  value: string;
}

export type UserExperience = {
  company: string;
  designation: string;
  experience: string | null | undefined;
  start_date: string;
  end_date: string;
  description: string;
}

export type UserEducation = {
  degree: string;
  school: string;
  year: string;
}

export type UserCertification = {
  title: string;
  description: string;
  date: string;
}

export type UserAchievement = {
  title: string;
  description: string;
  date: string;
}
    
export type UserEditor = { 
  title: string
  fields: {
    name: string;
    type: string;
    label: string;
    value: string;
  }[]
  save: (value: NonNullable<UserEditor>) => void;
} | null;

export type UserExperienceEditor = {
  company: string;
  designation: string;
  start_date: Date;
  end_date: Date;
  description: string;
  save: (company: string, designation: string, start_date: Date, end_date: Date, description: string) => void;
}

export type UserEducationEditor = {
  degree: string;
  school: string;
  year: string;
  save: (degree: string, school: string, year: string) => void
}
