import { IndustryItem, ServiceItem } from "./types";

export const SERVICES: ServiceItem[] = [
  {
    slug: "software-development",
    name: "Software Development",
    shortDesc: "Websites, web applications, mobile apps and custom software built for your business.",
    fullDesc:
      "We engineer reliable, scalable digital products tailored to your operational workflows — from high-converting corporate websites to enterprise web and mobile platforms.",
    iconName: "MonitorCode",
    subServices: [
      "Website Development",
      "Web Applications",
      "Mobile Applications",
      "Custom Software",
    ],
    deliverables: [
      "Full-stack architecture & API engineering",
      "Responsive cross-device user interfaces",
      "Database design & third-party integrations",
      "Automated testing & deployment pipelines",
    ],
  },
  {
    slug: "ai-automation",
    name: "AI & Automation",
    shortDesc: "AI assistants, chatbots and intelligent workflows that remove manual work.",
    fullDesc:
      "Deploy practical AI systems that streamline customer engagement, automate repetitive operations, and integrate directly with your existing business tools.",
    iconName: "Cpu",
    subServices: [
      "AI Chatbots",
      "AI Assistants",
      "Workflow Automation",
      "Business Automation",
    ],
    deliverables: [
      "Custom-trained conversational assistants",
      "Document & data processing pipelines",
      "CRM & ERP workflow orchestration",
      "Monitoring, guardrails & human handoff",
    ],
  },
  {
    slug: "smart-home-iot",
    name: "Smart Home & IoT",
    shortDesc: "Connected homes and IoT devices that are secure and effortless to control.",
    fullDesc:
      "Design and integrate unified smart environments with intelligent lighting, automated climate and security controls, and reliable IoT sensor networks.",
    iconName: "Home",
    subServices: [
      "Home Automation",
      "Smart Security",
      "IoT Systems",
      "Device Integration",
    ],
    deliverables: [
      "Unified mobile & voice control hubs",
      "Automated lighting, access & security",
      "Edge sensor telemetry & dashboards",
      "Local-first reliability & remote access",
    ],
  },
  {
    slug: "cloud-solutions",
    name: "Cloud Solutions",
    shortDesc: "Reliable, scalable cloud infrastructure, deployment and server management.",
    fullDesc:
      "Modernize your hosting and infrastructure with resilient cloud architectures, automated deployments, and proactive server administration.",
    iconName: "Cloud",
    subServices: [
      "Cloud Infrastructure",
      "Cloud Deployment",
      "Server Management",
      "Cloud Integration",
    ],
    deliverables: [
      "High-availability cloud architecture",
      "CI/CD & zero-downtime deployments",
      "24/7 uptime monitoring & backups",
      "Cost optimization & security hardening",
    ],
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    shortDesc: "Grow visibility, search rankings and brand presence across digital channels.",
    fullDesc:
      "Data-driven digital growth strategies combining technical SEO, targeted advertising, social media management, and cohesive brand development.",
    iconName: "BarChart3",
    subServices: [
      "SEO",
      "Social Media Marketing",
      "Digital Advertising",
      "Brand Development",
    ],
    deliverables: [
      "Technical & on-page SEO audits",
      "Targeted campaign management",
      "Consistent visual & brand messaging",
      "Transparent analytics & conversion tracking",
    ],
  },
  {
    slug: "it-infrastructure",
    name: "IT Infrastructure",
    shortDesc: "Networks, cybersecurity and ongoing IT support that keep systems running.",
    fullDesc:
      "End-to-end IT infrastructure setup, network engineering, cybersecurity protection, and responsive maintenance for growing organizations.",
    iconName: "ShieldCheck",
    subServices: [
      "Network Setup",
      "Cybersecurity",
      "IT Support",
      "System Maintenance",
    ],
    deliverables: [
      "Structured enterprise & office networking",
      "Endpoint protection & firewall hardening",
      "Dedicated helpdesk & remote diagnostics",
      "Preventive hardware & software maintenance",
    ],
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: "education",
    name: "Education",
    iconName: "GraduationCap",
    summary: "Digital learning portals, campus networking, and administrative automation.",
    solutions: [
      "Learning management & student portals",
      "Campus-wide Wi-Fi & IT infrastructure",
      "Automated admissions & enquiry assistants",
    ],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    iconName: "HeartPulse",
    summary: "Secure patient scheduling, clinical workflows, and compliant cloud systems.",
    solutions: [
      "Patient booking & appointment portals",
      "Encrypted cloud storage & backups",
      "AI-assisted triage & enquiry routing",
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    iconName: "Building2",
    summary: "Smart-home ready properties, listing platforms, and lead automation.",
    solutions: [
      "Smart home & IoT pre-wiring integration",
      "Interactive property & client portals",
      "24/7 AI lead qualification chatbots",
    ],
  },
  {
    slug: "retail",
    name: "Retail",
    iconName: "ShoppingBag",
    summary: "E-commerce platforms, inventory sync, and omnichannel digital marketing.",
    solutions: [
      "Custom e-commerce & POS integrations",
      "Performance marketing & local SEO",
      "Automated customer support workflows",
    ],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    iconName: "Factory",
    summary: "IoT monitoring, ERP workflow automation, and resilient plant IT.",
    solutions: [
      "Sensor telemetry & equipment alerts",
      "Custom operations & inventory software",
      "Industrial network security & uptime",
    ],
  },
  {
    slug: "enterprise",
    name: "Enterprise",
    iconName: "Briefcase",
    summary: "Unified cloud infrastructure, custom software, and managed cybersecurity.",
    solutions: [
      "Multi-department custom web platforms",
      "Cloud migration & DevOps automation",
      "Enterprise cybersecurity & IT support",
    ],
  },
];

export const WHY_CHOOSE_GENTRIX = [
  {
    title: "Smart & Modern",
    description:
      "Built with the latest tools, practical AI, and clean design.",
    iconName: "Lightbulb" as const,
  },
  {
    title: "Reliable & Secure",
    description:
      "Fast, safe systems you can depend on every single day.",
    iconName: "ShieldCheck" as const,
  },
  {
    title: "Ready to Grow",
    description:
      "Easily expands as your business, team, and customers grow.",
    iconName: "Layers" as const,
  },
  {
    title: "Always Supported",
    description:
      "Ongoing updates, monitoring, and help whenever you need it.",
    iconName: "Headphones" as const,
  },
];
