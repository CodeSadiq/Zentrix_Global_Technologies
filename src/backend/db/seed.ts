import { EnquiryItem, ProjectItem, ReviewItem, SiteSettings } from "@/types";

export interface DatabaseSchema {
  projects: ProjectItem[];
  reviews: ReviewItem[];
  enquiries: EnquiryItem[];
  settings: SiteSettings;
}

export function createInitialData(): DatabaseSchema {
  const now = Date.now();
  const day = 86_400_000;
  const hour = 3_600_000;

  return {
    projects: [
      {
        id: "proj-1",
        slug: "sample-enterprise-portal",
        title: "Sample Project A — Enterprise Portal",
        shortDescription:
          "Placeholder entry for an active web application and cloud deployment.",
        overview:
          "This is an editable placeholder project managed from the Gentrix Admin Dashboard. Replace with verified client project details, scope, and deliverables.",
        servicesUsed: ["Software Development", "Cloud Solutions"],
        thumbnailUrl: "/images/project-1.jpg",
        images: [],
        status: "In Progress",
        expectedCompletionDate: new Date(now + 12 * day + 8 * hour).toISOString(),
        timeline: [
          { phase: "Phase 01", label: "Architecture & UI Design", status: "Completed" },
          { phase: "Phase 02", label: "Core Platform Engineering", status: "In Progress" },
          { phase: "Phase 03", label: "Cloud Deployment & QA", status: "Upcoming" },
        ],
        published: true,
        createdAt: new Date(now - 10 * day).toISOString(),
      },
      {
        id: "proj-2",
        slug: "sample-ai-workflow-suite",
        title: "Sample Project B — AI Workflow Suite",
        shortDescription:
          "Placeholder entry for an automated assistant and business workflow integration.",
        overview:
          "Editable placeholder for an AI & Automation engagement. Update timelines, status, and imagery directly from the admin panel.",
        servicesUsed: ["AI & Automation", "IT Infrastructure"],
        thumbnailUrl: "/images/project-2.jpg",
        images: [],
        status: "In Progress",
        expectedCompletionDate: new Date(now + 6 * day + 14 * hour).toISOString(),
        timeline: [
          { phase: "Phase 01", label: "Workflow Mapping", status: "Completed" },
          { phase: "Phase 02", label: "Assistant Integration", status: "In Progress" },
          { phase: "Phase 03", label: "Validation & Handover", status: "Upcoming" },
        ],
        published: true,
        createdAt: new Date(now - 6 * day).toISOString(),
      },
      {
        id: "proj-3",
        slug: "sample-smart-home-ecosystem",
        title: "Sample Project C — Smart Home Ecosystem",
        shortDescription:
          "Placeholder entry demonstrating a completed smart automation deployment.",
        overview:
          "Editable placeholder representing a completed Smart Home & IoT installation. Marked as Completed in the database.",
        servicesUsed: ["Smart Home & IoT", "IT Infrastructure"],
        thumbnailUrl: "/images/project-3.jpg",
        images: [],
        status: "Completed",
        expectedCompletionDate: new Date(now - 3 * day).toISOString(),
        timeline: [
          { phase: "Phase 01", label: "Site Assessment & Wiring", status: "Completed" },
          { phase: "Phase 02", label: "Hub & Device Integration", status: "Completed" },
          { phase: "Phase 03", label: "Security Testing & Handover", status: "Completed" },
        ],
        published: true,
        createdAt: new Date(now - 30 * day).toISOString(),
      },
    ],
    reviews: [
      {
        id: "rev-1",
        projectId: "proj-1",
        projectName: "Sample Project A — Enterprise Portal",
        customerName: "Aarav Mehta — Operations Lead",
        rating: 5,
        reviewText:
          "Zentrix delivered a fast, reliable cloud portal that unified our internal workflows ahead of schedule.",
        projectThumbnail: "/images/project-1.jpg",
        reviewDate: new Date(now - 7 * day).toISOString(),
        status: "approved",
      },
      {
        id: "rev-2",
        projectId: "proj-2",
        projectName: "Sample Project B — AI Workflow Suite",
        customerName: "Sophia Chen — Digital Director",
        rating: 5,
        reviewText:
          "The automated assistant cut manual ticket triage dramatically and integrated cleanly with our tools.",
        projectThumbnail: "/images/project-2.jpg",
        reviewDate: new Date(now - 5 * day).toISOString(),
        status: "approved",
      },
      {
        id: "rev-3",
        projectId: "proj-3",
        projectName: "Sample Project C — Smart Home Ecosystem",
        customerName: "Daniel Brooks — Property Owner",
        rating: 5,
        reviewText:
          "Seamless smart lighting, security, and local automation control—everything works effortlessly from one hub.",
        projectThumbnail: "/images/project-3.jpg",
        reviewDate: new Date(now - 2 * day).toISOString(),
        status: "approved",
      },
    ],
    enquiries: [],
    settings: {
      stats: {
        projectsDelivered: "120+",
        industriesServed: "12+",
        clientSatisfaction: "98%",
        yearsOfExperience: "6+",
      },
      company: {
        mission: "[Editable placeholder — set in Admin Dashboard]",
        vision: "[Editable placeholder — set in Admin Dashboard]",
        email: "[Official email placeholder]",
        phone: "[Phone placeholder]",
        address: "[Business address placeholder]",
      },
    },
  };
}
