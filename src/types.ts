export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  product: string;
  requirements: string;
  budget: string;
  timeline: string;
  score?: number;
  rationale?: string;
  status: "new" | "qualified" | "demo_done" | "closed";
  assignedTo: string;
  date: string;
  followUpNotes?: string;
}

export interface Blog {
  id: string;
  title: string;
  snippet: string;
  content: string;
  category: string;
  keywords: string[];
  metaDescription: string;
  date: string;
  readTime: string;
  published: boolean;
}

export interface ProductDetails {
  id: string;
  name: string;
  logoUrl?: string;
}

export interface ServiceDetail {
  id: string;
  name: string;
  shortDesc: string;
  icon: string;
  features: string[];
  techStack: string[];
}
