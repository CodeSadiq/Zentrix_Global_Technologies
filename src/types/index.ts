export type ServiceSlug = string;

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
  industries?: string[];
  thumbnailUrl?: string;
  liveUrl?: string;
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

export interface TicketMessage {
  id: string;
  sender: "client" | "admin";
  senderName: string;
  text: string;
  createdAt: string;
}

export interface EnquiryItem {
  id: string;
  ticketNumber?: string;
  fullName: string;
  email: string;
  phone: string;
  companyName?: string;
  serviceInterestedIn: string;
  projectDescription: string;
  createdAt: string;
  status: "new" | "reviewed" | "contacted";
  messages?: TicketMessage[];
}

export interface SiteSettings {
  heroProjectIds?: string[];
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
