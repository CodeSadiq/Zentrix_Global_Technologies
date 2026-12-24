import { EnquiryItem, ProjectItem, ReviewItem, ServiceItem, SiteSettings } from "@/types";
import { SERVICES } from "@/frontend/data";

export interface DatabaseSchema {
  projects: ProjectItem[];
  reviews: ReviewItem[];
  enquiries: EnquiryItem[];
  services?: ServiceItem[];
  settings: SiteSettings;
}

export function createInitialData(): DatabaseSchema {
  return {
    projects: [],
    reviews: [],
    enquiries: [],
    services: [...SERVICES],
    settings: {
      stats: {
        projectsDelivered: "",
        industriesServed: "",
        clientSatisfaction: "",
        yearsOfExperience: "",
      },
      company: {
        mission: "",
        vision: "",
        email: "",
        phone: "",
        address: "",
      },
    },
  };
}
