import {
  Users, Landmark, GraduationCap, HeartPulse, Building2, Store, Smartphone, Layers,
  type LucideIcon,
} from "lucide-react";

// Areas MultiSarv is building in. The live list comes from the Firestore `domains`
// collection (managed in core). These placeholders are used until it is seeded or
// if it cannot be read. Keep copy general: no product names, status, dates or prices.
export interface Domain {
  id: string;
  name: string;
  description: string;
  icon: string;
  order: number;
  published: boolean;
}

export const DOMAIN_ICONS: Record<string, LucideIcon> = {
  Users, Landmark, GraduationCap, HeartPulse, Building2, Store, Smartphone, Layers,
};

export function domainIcon(name: string): LucideIcon {
  return DOMAIN_ICONS[name] ?? Layers;
}

export const DEFAULT_DOMAINS: Domain[] = [
  { id: "hr-payroll", name: "HR & Payroll", description: "Tools that help organisations manage their people and salaries.", icon: "Users", order: 1, published: true },
  { id: "finance-accounting", name: "Finance & Accounting", description: "Reliable software for managing money, records and reports.", icon: "Landmark", order: 2, published: true },
  { id: "education", name: "Education", description: "Digital tools for institutes, teachers and learners.", icon: "GraduationCap", order: 3, published: true },
  { id: "healthcare", name: "Healthcare", description: "Secure technology for care providers and patients.", icon: "HeartPulse", order: 4, published: true },
  { id: "housing-societies", name: "Housing Societies", description: "Technology for societies and the people who manage them.", icon: "Building2", order: 5, published: true },
  { id: "marketplaces", name: "Marketplaces", description: "Platforms that connect buyers and sellers.", icon: "Store", order: 6, published: true },
  { id: "consumer-apps", name: "Consumer Apps", description: "Simple, useful apps for everyday life.", icon: "Smartphone", order: 7, published: true },
];
