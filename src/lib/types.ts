export type ServiceSlug =
  | "software-development"
  | "ai-automation"
  | "smart-home-iot"
  | "cloud-solutions"
  | "digital-marketing"
  | "it-infrastructure";

export interface ServiceItem {
  slug: ServiceSlug;
  name: string;
  shortDesc: string;
  fullDesc: string;
  iconName: "MonitorCode" | "Cpu" | "Home" | "Cloud" | "BarChart3" | "ShieldCheck";
  subServices: string[];
  deliverables: string[];
}

export interface IndustryItem {
  slug: string;
  name: string;
  iconName: "GraduationCap" | "HeartPulse" | "Building2" | "ShoppingBag" | "Factory" | "Briefcase";
  summary: string;
  solutions: string[];
}

export type ProjectStatus =
  | "Upcoming"
  | "In Progress"
  | "Completed"
  | "On Hold"
  | "Delayed";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  servicesUsed: string[];
  thumbnailUrl?: string;
  images: string[];
  status: ProjectStatus;
  expectedCompletionDate: string; // ISO string
  timeline: { phase: string; label: string; status: string }[];
  published: boolean;
  createdAt: string;
}

export interface ReviewItem {
  id: string;
  projectId: string;
  projectName: string;
  customerName: string;
  rating: number;
  reviewText: string;
  projectThumbnail?: string;
  reviewDate: string;
  status: "pending" | "approved" | "rejected";
}

export interface EnquiryItem {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  companyName?: string;
  serviceInterestedIn: string;
  projectDescription: string;
  createdAt: string;
  status: "new" | "reviewed" | "contacted";
}

export interface SiteSettings {
  stats: {
    projectsDelivered: string;
    industriesServed: string;
    clientSatisfaction: string;
    yearsOfExperience: string;
  };
  company: {
    mission: string;
    vision: string;
    email: string;
    phone: string;
    address: string;
  };
}
