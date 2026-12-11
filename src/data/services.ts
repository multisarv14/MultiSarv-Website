import { ServiceDetail } from "../types";

export const SERVICES: ServiceDetail[] = [
  {
    id: "soft-dev",
    name: "Custom Software Development",
    shortDesc: "Business software designed around your processes, built to grow with your workload.",
    icon: "Code",
    features: ["Integration with your existing systems", "Clean, maintainable architecture", "Scalable back-end services"],
    techStack: ["React", "TypeScript", "Node.js", "Firebase", "Go"]
  },
  {
    id: "mobile-apps",
    name: "Mobile App Development",
    shortDesc: "Android and iOS apps with a fast, consistent experience on every device.",
    icon: "Activity",
    features: ["Cross-platform apps from one codebase", "Works with weak or no connectivity", "Push notifications and live data sync"],
    techStack: ["Flutter", "Dart", "Firebase Cloud Messaging"]
  },
  {
    id: "crm-custom",
    name: "CRM Development",
    shortDesc: "Customer and sales tracking tailored to the way your team actually works.",
    icon: "Layers",
    features: ["Integration with other tools", "Sales and performance dashboards", "Instant alerts for new enquiries"],
    techStack: ["Tailwind", "REST API", "Cloud Functions"]
  },
  {
    id: "ai-integrate",
    name: "AI Integration",
    shortDesc: "Add practical AI features, such as document search and smart assistants, to your existing workflows.",
    icon: "Bot",
    features: ["Assistants trained on your own documents", "Prompt design and testing", "Search across company knowledge"],
    techStack: ["Google Gemini", "Vertex AI", "LangChain"]
  },
  {
    id: "biz-auto",
    name: "Business Automation",
    shortDesc: "Turn repetitive manual tasks into automatic workflows that run on their own.",
    icon: "Sliders",
    features: ["Rule-based triggers", "Automated reports and notifications", "Scheduled background jobs"],
    techStack: ["Firebase Cloud Functions", "Pub/Sub", "Scheduler"]
  },
  {
    id: "saas-launch",
    name: "SaaS Development",
    shortDesc: "End-to-end product engineering, from the first idea to a live, billable service.",
    icon: "Globe",
    features: ["Subscription billing integration", "Support for multiple customer accounts", "Role-based user access"],
    techStack: ["React", "Firebase", "Stripe API"]
  },
  {
    id: "digi-transform",
    name: "Digital Transformation",
    shortDesc: "Move from spreadsheets and legacy systems to modern cloud software, step by step.",
    icon: "Briefcase",
    features: ["Review of your current systems", "Phased migration plan", "Data checks at every stage"],
    techStack: ["Cloud Migration", "ETL Pipelines", "Firebase"]
  },
  {
    id: "cloud-solutions",
    name: "Cloud Solutions",
    shortDesc: "Reliable cloud hosting on Google Cloud with automatic backups and monitoring.",
    icon: "Shield",
    features: ["Auto-scaling infrastructure", "Scheduled backups", "Uptime monitoring"],
    techStack: ["GCP", "Cloud Run", "Firebase Hosting"]
  }
];
