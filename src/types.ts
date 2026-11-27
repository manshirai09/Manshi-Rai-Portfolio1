export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags?: string[];
  isCustom?: boolean;
  url?: string;
  github?: string;
  displayOrder?: number;
  featured?: boolean;
  status?: "published" | "draft";
  projectType?: "personal" | "freelance" | "internship";
  
  // High-fidelity detail popup & Case study fields
  problemStatement?: string;
  solutionDetails?: string;
  featuresList?: string[];
  techStack?: string[];
  challenges?: string;
  screenshots?: string[];
  objective?: string;
  myRole?: string;
  process?: string;
  result?: string;
}

export interface Video {
  id: string;
  title: string;
  url: string;
  duration: string;
  thumbnail: string;
  isCustom?: boolean;
  displayOrder?: number;
  featured?: boolean;
  status?: "published" | "draft";
}

export interface Stat {
  id: string;
  label: string;
  value: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  createdAt: string;
  read?: boolean;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  skills: string[];
  description: string;
  image: string;
  pdf?: string;
  driveLink?: string;
  verificationLink?: string;
  displayOrder: number;
  featured: boolean;
  status: "published" | "draft";
}

export interface PortfolioData {
  projects: Project[];
  videos: Video[];
  stats: Stat[];
  contacts: ContactMessage[];
  certificates?: Certificate[];
}

export interface Skill {
  id: string;
  name: string;
  category: "development" | "design" | "tools" | "progress";
  percentage?: number;
  color?: string;
  displayOrder: number;
  tags?: string[];
}

export interface AboutConfig {
  name?: string;
  heroTitle: string;
  heroSubtitle?: string;
  heroDescription?: string;
  aboutDescription: string;
  experienceYears: string | number;
  availability: string;
  contactEmail?: string;
  contactPhone?: string;
  email?: string;
  phone?: string;
  socials?: {
    github?: string;
    linkedin?: string;
    behance?: string;
    instagram?: string;
    leetcode?: string;
    youtube?: string;
  };
  linkedin?: string;
  behance?: string;
  instagram?: string;
  youtube?: string;
  github?: string;
  leetcode?: string;
}

export interface ResumeConfig {
  resumeUrl: string;
}

export interface SettingsConfig {
  portfolioName: string;
  seoTitle: string;
  metaDescription: string;
  favicon?: string;
  googleAnalyticsId?: string;
  themeSettings?: string;
  keywords?: string;
  ogImage?: string;
  canonicalUrl?: string;
  structuredData?: string; // JSON schema block for SEO
}

export interface Experience {
  id: string;
  companyName: string;
  role: string;
  employmentType: string; // e.g. Full-time, Freelance, Contract, Internship
  duration: string; // e.g. "June 2024 - Present"
  location: string;
  description: string;
  skillsUsed: string[];
  companyLogo?: string;
  displayOrder: number;
}

export interface Education {
  id: string;
  institute: string;
  degree: string;
  branch: string;
  startYear: string;
  endYear: string;
  grade?: string; // Optional grade or CGPA
  description: string;
  displayOrder: number;
}

export interface Testimonial {
  id: string;
  clientName: string;
  company: string;
  position: string;
  review: string;
  clientPhoto?: string;
  rating: number; // 1 to 5 stars
  displayOrder: number;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  displayOrder: number;
}

export interface ResumeVersion {
  id: string;
  label: string;
  url: string;
  active: boolean;
}

export interface ProfileConfig {
  name: string;
  email: string;
  profilePicture?: string;
}

export interface HireMeRequest {
  id: string;
  name: string;
  email: string;
  companyName: string;
  country: string;
  projectType: string;
  budgetRange: string;
  timeline: string;
  preferredCommunication: string;
  description: string;
  attachmentUrl?: string;
  status: "new" | "in-progress" | "completed" | "rejected";
  createdAt: string;
}

export interface Booking {
  id: string;
  name: string;
  email: string;
  company: string;
  date: string;
  time: string;
  meetingType: "meet" | "zoom" | "phone" | "whatsapp";
  purpose: string;
  notes?: string;
  createdAt: string;
}

export interface LiveChatConfig {
  whatsappEnabled: boolean;
  emailEnabled: boolean;
  whatsappNumber: string;
  defaultMessage: string;
  supportEmail: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  coverImage: string;
  category: string;
  tags: string[];
  author: string;
  content: string;
  readingTime: string;
  seoTitle: string;
  metaDescription: string;
  status: "draft" | "published";
  featured: boolean;
  createdAt: string;
  likes?: number;
}

export interface Lead {
  id: string;
  clientName: string;
  company: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  source: string;
  status: "new" | "contacted" | "proposal-sent" | "negotiation" | "won" | "lost";
  priority: "low" | "medium" | "high";
  followUpDate?: string;
  notes: string;
  createdAt: string;
}

export interface InAppNotification {
  id: string;
  title: string;
  description: string;
  type: "message" | "hire_me" | "booking" | "lead" | "milestone";
  read: boolean;
  createdAt: string;
}

export interface TrafficStats {
  id: string;
  totalVisitors: number;
  uniqueVisitors: number;
  pageViews: number;
  projectViews: { [projectId: string]: number };
  certificateViews: { [certificateId: string]: number };
  resumeDownloads: number;
  contactSubmissions: number;
  hireMeRequests: number;
  appointmentRequests: number;
  bookmarkedProjects: { [projectId: string]: number };
  visitorCountries: { [country: string]: number };
  visitorDevices: { [device: string]: number };
  trafficSources: { [source: string]: number };
}

