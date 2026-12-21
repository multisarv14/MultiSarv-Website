// Site content model. DEFAULT_SITE_CONTENT is the existing website copy, migrated
// verbatim. Firestore (collection siteContent) overrides it per document; the admin
// panel edits those documents. Keep this file free of browser-only code.
import { SERVICES } from "./services";
import { INDUSTRIES } from "./industries";
import { ADDRESS_LINES } from "../seo";

export interface NavChild { label: string; path: string }
export interface NavItem { label: string; path: string; visible: boolean; autoServices?: boolean; children?: NavChild[] }
export interface SocialLink { label: string; url: string; visible: boolean }
export interface FooterLink { label: string; path: string }

export interface SiteSettings {
  siteName: string;
  tagline: string;
  logoUrl: string; // empty = bundled logo
  faviconUrl: string; // empty = bundled favicon
  metaTitle: string;
  metaDescription: string;
  nav: NavItem[];
  contactButtonLabel: string;
  footer: {
    description: string; tagline: string; copyright: string; companyLinks: FooterLink[];
    servicesHeading: string; industriesHeading: string;
  };
  social: SocialLink[];
}

export interface HomeSectionRef { id: string; visible: boolean }
export interface CtaLink { label: string; to: string }
export interface HomeCapability { title: string; desc: string; icon: string; to: string }
export interface HomeStep { title: string; desc: string; icon: string }
export interface HomeContent {
  sections: HomeSectionRef[];
  hero: {
    badge: string; titleLead: string; titleHighlight: string; description: string; imageUrl: string;
    primaryCta: CtaLink; secondaryCta: CtaLink;
  };
  stats: { val: string; label: string }[];
  capabilities: { kicker: string; title: string; intro: string; items: HomeCapability[] };
  industries: { kicker: string; title: string; intro: string };
  process: { kicker: string; title: string; items: HomeStep[] };
  tech: { kicker: string; title: string; groups: { group: string; items: string[] }[] };
  cta: { title: string; text: string; label: string; to: string };
}

export interface ServiceItem {
  id: string; name: string; shortDesc: string; icon: string; imageUrl: string;
  features: string[]; techStack: string[]; active: boolean; order: number;
}
export interface IndustryItem {
  id: string; name: string; line: string; icon: string; imageUrl: string; category: string; active: boolean; order: number;
}

export interface AboutContent {
  kicker: string; title: string; intro: string;
  storyKicker: string; storyTitle: string; storyParagraphs: string[]; imageUrl: string;
  cards: { title: string; desc: string; icon: string }[];
  founder: { heading: string; title: string; name: string; role: string; imageUrl: string };
  techHeading: string; tech: { name: string; desc: string }[];
  ctaTitle: string;
}

export interface ContactContent {
  email: string; phone: string; addressLines: string[]; locationLine: string; mapEmbedUrl: string;
  kicker: string; title: string; intro: string;
  formEnabled: boolean; formTitle: string; successMessage: string; disabledMessage: string;
  faq: { q: string; a: string }[];
}

export interface SiteContent {
  settings: SiteSettings;
  home: HomeContent;
  about: AboutContent;
  contact: ContactContent;
  services: { items: ServiceItem[] };
  industries: { items: IndustryItem[] };
}

export type SiteDocKey = keyof SiteContent;
export const SITE_DOC_KEYS: SiteDocKey[] = ["settings", "home", "about", "contact", "services", "industries"];

export const HOME_SECTION_LABELS: Record<string, string> = {
  hero: "Hero banner",
  stats: "Stats strip",
  capabilities: "Capabilities (services)",
  industries: "Industries",
  process: "How we work",
  tech: "Technology stack",
  cta: "Call to action",
};

export const DEFAULT_SITE_CONTENT: SiteContent = {
  settings: {
    siteName: "MultiSarv",
    tagline: "Innovate. Integrate. Inspire.",
    logoUrl: "",
    faviconUrl: "",
    metaTitle: "MultiSarv | Innovate. Integrate. Inspire.",
    metaDescription:
      "MultiSarv builds custom software, mobile apps and cloud solutions for businesses in India. Based in Pune, Maharashtra.",
    nav: [
      { label: "Home", path: "/", visible: true },
      { label: "Industries", path: "/#industries", visible: true },
      { label: "Services", path: "/services", visible: true, autoServices: true },
      {
        label: "Company", path: "/about", visible: true,
        children: [{ label: "About Us", path: "/about" }, { label: "Investors", path: "/investors" }, { label: "Blogs", path: "/blogs" }],
      },
      { label: "Careers", path: "/careers", visible: true },
    ],
    contactButtonLabel: "Contact Us",
    footer: {
      description: "Custom software, mobile apps and cloud solutions for businesses in India.",
      tagline: "Innovate. Integrate. Inspire.",
      copyright: "MultiSarv Technologies Pvt. Ltd. All rights reserved.",
      companyLinks: [
        { label: "About Us", path: "/about" },
        { label: "Careers", path: "/careers" },
        { label: "Investors", path: "/investors" },
        { label: "Blogs", path: "/blogs" },
        { label: "Contact Us", path: "/contact" },
      ],
      servicesHeading: "Services",
      industriesHeading: "Industries",
    },
    social: [],
  },
  home: {
    sections: Object.keys(HOME_SECTION_LABELS).map((id) => ({ id, visible: true })),
    hero: {
      badge: "Technology company · Pune, India",
      titleLead: "Technology that powers",
      titleHighlight: "modern business",
      description: "MultiSarv designs and builds web, mobile, cloud and AI solutions for organisations across industries in India.",
      imageUrl: "",
      primaryCta: { label: "Talk to Our Team", to: "/contact" },
      secondaryCta: { label: "Our Services", to: "/services" },
    },
    stats: [
      { val: "15+", label: "solutions in development" },
      { val: "8", label: "industries" },
    ],
    capabilities: {
      kicker: "Capabilities",
      title: "End-to-end technology capabilities",
      intro: "Everything needed to take a business idea from concept to a live, supported system.",
      items: [
        { title: "Web Applications", desc: "Fast, secure web platforms and portals for customers, partners and teams.", icon: "Globe", to: "/services/soft-dev" },
        { title: "Mobile Apps", desc: "Android and iOS apps that work reliably, even on weak connections.", icon: "Smartphone", to: "/services/mobile-apps" },
        { title: "Cloud", desc: "Scalable cloud hosting with backups, monitoring and access control.", icon: "Cloud", to: "/services/cloud-solutions" },
        { title: "AI", desc: "Practical AI features such as smart search and assistants for your workflows.", icon: "Bot", to: "/services/ai-integrate" },
        { title: "CRM and ERP", desc: "Sales, operations, billing and HR systems built around how you work.", icon: "Database", to: "/services/crm-custom" },
      ],
    },
    industries: { kicker: "Industries", title: "Industries we serve", intro: "Technology for organisations across a wide range of sectors." },
    process: {
      kicker: "How we work",
      title: "A clear process from idea to launch",
      items: [
        { title: "Discover", desc: "We learn your business, users and goals.", icon: "Search" },
        { title: "Design", desc: "We plan the solution, screens and data.", icon: "PenTool" },
        { title: "Build", desc: "We develop in short cycles with regular demos.", icon: "Hammer" },
        { title: "Launch", desc: "We test, deploy and train your team.", icon: "Rocket" },
        { title: "Support", desc: "We monitor, fix and keep improving.", icon: "LifeBuoy" },
      ],
    },
    tech: {
      kicker: "Technology stack",
      title: "Modern, proven technology",
      groups: [
        { group: "Front end", items: ["React", "TypeScript", "Tailwind CSS"] },
        { group: "Mobile", items: ["Flutter", "Dart"] },
        { group: "Back end", items: ["Node.js", "Firebase", "Cloud Functions"] },
        { group: "Cloud and data", items: ["Google Cloud", "Firestore", "Cloud Run"] },
        { group: "AI", items: ["Google Gemini", "Vertex AI"] },
      ],
    },
    cta: { title: "Have a project in mind?", text: "Tell us what you need and our team will get back to you.", label: "Contact Us", to: "/contact" },
  },
  about: {
    kicker: "MultiSarv Corporate Identity",
    title: "Our Mission, Vision, and Strategy",
    intro: "Learn what MultiSarv stands for and who is behind it.",
    storyKicker: "Our Story",
    storyTitle: "Built in India. Engineered for Scale.",
    storyParagraphs: [
      "MultiSarv Technologies was founded to bring dependable, professional software to Indian businesses of every size. Global software rarely fits India's local regulatory, language and operational needs, and we build technology that does.",
      "We are based in Pune and build web, mobile, cloud and AI solutions for organisations across industries, on Google Cloud and Firebase.",
    ],
    imageUrl: "",
    cards: [
      { title: "Company Vision", desc: "To make secure, professional business software accessible to startups and established companies alike.", icon: "Eye" },
      { title: "Company Mission", desc: "To replace fragile, hard-to-maintain systems with secure, low-maintenance cloud software that Indian businesses of every size can afford.", icon: "Award" },
      { title: "Innovation Strategy", desc: "We ship focused products fast, listen closely to customer feedback, and give every client a clear quote and a practical technical plan.", icon: "Cpu" },
    ],
    founder: { heading: "Leadership", title: "Meet the founder", name: "Mr. Mukesh", role: "Founder", imageUrl: "" },
    techHeading: "Our Technology Foundation",
    tech: [
      { name: "Google Firebase", desc: "Real-time Firestore, Auth, Hosting" },
      { name: "Google Cloud", desc: "Cloud Run, backups & monitoring" },
      { name: "React & TypeScript", desc: "Modern frontend architecture" },
      { name: "Flutter", desc: "Cross-platform mobile apps" },
    ],
    ctaTitle: "Ready to partner with MultiSarv?",
  },
  contact: {
    email: "contact@multisarv.com",
    phone: "",
    addressLines: ADDRESS_LINES,
    locationLine: "Pune, Maharashtra, India",
    mapEmbedUrl: "",
    kicker: "Get in Touch",
    title: "Contact MultiSarv",
    intro: "Have a question or a custom software project in mind? Send us a message and our team will get back to you.",
    formEnabled: true,
    formTitle: "Send us a message",
    successMessage: "Thank you for contacting MultiSarv. Our team will get back to you shortly.",
    disabledMessage: "Our contact form is temporarily unavailable. Please email us directly.",
    faq: [{ q: "Is my data secure?", a: "Yes. Your message is stored securely and is visible only to the MultiSarv team." }],
  },
  services: {
    items: SERVICES.map((s, i) => ({ ...s, imageUrl: "", active: true, order: i + 1 })),
  },
  industries: {
    items: INDUSTRIES.map((s, i) => ({ ...s, imageUrl: "", category: "", active: true, order: i + 1 })),
  },
};
