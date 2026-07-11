export interface Education {
  id: string
  degree: string
  institution: string
  year: string
}

export interface Skill {
  id: string
  name: string
  category: string
}

export interface Experience {
  id: string
  role: string
  company: string
  description: string
  duration: string
}

export interface Project {
  id: string
  title: string
  description: string
  technologies: string
  githubUrl: string
  liveUrl: string
}

export interface ContactInfo {
  email: string
  phone: string
  linkedin: string
  github: string
  website: string
}

export interface Portfolio {
  id: string
  createdAt: string
  updatedAt: string
  // Personal
  fullName: string
  title: string
  bio: string
  profileImage?: string
  // Education
  education: Education[]
  // Skills
  skills: Skill[]
  // Experience
  experience: Experience[]
  // Projects
  projects: Project[]
  // Contact
  contact: ContactInfo
}

export type PortfolioFormData = Omit<Portfolio, 'id' | 'createdAt' | 'updatedAt'>
