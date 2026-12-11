// "Our Work": solutions currently in development, grouped by industry.
// Public copy only: no product names, client names, logos, screenshots or results.
export type WorkIcon =
  | "Building" | "Network" | "Home" | "Car" | "Milk" | "Wallet" | "Briefcase" | "Users" | "GraduationCap";

export interface WorkItem {
  id: string;
  industry: string;
  title: string;
  summary: string;
  problem: string;
  building: string;
  modules: string[];
  platforms: string[];
  status: "In development";
  icon: WorkIcon;
}

export const WORK: WorkItem[] = [
  {
    id: "real-estate-sales",
    industry: "Real Estate",
    title: "Sales CRM and operations",
    summary: "One system for enquiries, site visits, bookings and follow-ups.",
    problem: "Enquiries arrive from many sources and follow-ups are tracked in spreadsheets and chat groups, so leads are missed and managers lack a clear view of the pipeline.",
    building: "A sales CRM and operations platform that captures every enquiry, assigns it to the right person, schedules follow-ups and gives managers a live view of the pipeline.",
    modules: ["Lead capture and assignment", "Site-visit and follow-up scheduling", "Project and inventory catalogue", "Management reports"],
    platforms: ["Web", "Mobile"],
    status: "In development",
    icon: "Building",
  },
  {
    id: "real-estate-network",
    industry: "Real Estate",
    title: "Business-to-business network",
    summary: "A trusted network where property professionals work together.",
    problem: "Brokers, developers and channel partners share listings and leads informally, which makes it hard to verify partners, track referrals and keep information current.",
    building: "A business-to-business network where verified professionals can share listings, exchange leads and track collaboration in one place.",
    modules: ["Partner profiles and verification", "Shared listings", "Lead and referral tracking", "Notifications and messaging"],
    platforms: ["Web", "Mobile"],
    status: "In development",
    icon: "Network",
  },
  {
    id: "housing-societies",
    industry: "Housing Societies",
    title: "Billing, visitors and resident app",
    summary: "Maintenance billing, gate entries and resident communication in one app.",
    problem: "Societies manage maintenance bills, visitor entries and notices on paper and in messaging groups, which causes delays, disputes and gaps in records.",
    building: "A housing society platform that handles maintenance billing, visitor management and resident communication, with a mobile app for residents and committee members.",
    modules: ["Maintenance billing and receipts", "Visitor entry and approval", "Notices and announcements", "Resident and committee app"],
    platforms: ["Android", "Web"],
    status: "In development",
    icon: "Home",
  },
  {
    id: "automotive",
    industry: "Automotive",
    title: "Garage job cards and service booking",
    summary: "Digital job cards and online service booking for garages.",
    problem: "Garages record vehicle jobs on paper, so estimates, parts and service history are hard to find and customers are not kept informed.",
    building: "A garage management solution with digital job cards, online service booking and service history, so workshops and customers share the same up-to-date information.",
    modules: ["Digital job cards", "Online service booking", "Estimates and billing", "Vehicle service history"],
    platforms: ["Android", "Web"],
    status: "In development",
    icon: "Car",
  },
  {
    id: "dairy",
    industry: "Dairy",
    title: "Subscriptions and home delivery",
    summary: "Daily delivery subscriptions with simple billing for dairy businesses.",
    problem: "Dairy businesses track daily deliveries, skipped days and monthly payments by hand, which leads to billing errors and missed deliveries.",
    building: "A subscription and home-delivery platform where customers manage daily orders and pauses, and the business plans routes and collects payments.",
    modules: ["Customer subscriptions and pauses", "Delivery route planning", "Monthly billing and payments", "Delivery staff app"],
    platforms: ["Android", "Web"],
    status: "In development",
    icon: "Milk",
  },
  {
    id: "community-finance",
    industry: "Community Finance",
    title: "Savings group accounts",
    summary: "Clear records of contributions, loans and repayments for savings groups.",
    problem: "Savings groups keep contributions, loans and repayments in notebooks, which makes it hard to give every member a clear and trusted statement.",
    building: "An accounts platform for savings groups that records contributions, loans and repayments and gives every member a transparent statement.",
    modules: ["Member and group records", "Contributions and loans", "Repayment schedules", "Member statements"],
    platforms: ["Android", "Web"],
    status: "In development",
    icon: "Wallet",
  },
  {
    id: "recruitment",
    industry: "Recruitment",
    title: "Job portal",
    summary: "A portal that connects employers and job seekers.",
    problem: "Employers find it hard to reach suitable candidates, and job seekers cannot easily find and track relevant openings.",
    building: "A job portal where employers post openings and review applicants, and candidates build profiles, search jobs and track applications.",
    modules: ["Employer job posting", "Candidate profiles", "Search and applications", "Application tracking"],
    platforms: ["Web", "Mobile"],
    status: "In development",
    icon: "Briefcase",
  },
  {
    id: "hr-operations",
    industry: "HR and Business Operations",
    title: "Attendance, payroll and accounts",
    summary: "Attendance, payroll and basic accounts for growing teams.",
    problem: "Growing businesses manage attendance, salaries and accounts in separate tools, so month-end payroll and reporting take too much manual effort.",
    building: "A business operations suite that links attendance, payroll and accounts, so salaries and reports are prepared from one source of data.",
    modules: ["Attendance and leave", "Payroll processing", "Accounts and invoicing", "Reports"],
    platforms: ["Web", "Mobile"],
    status: "In development",
    icon: "Users",
  },
  {
    id: "education",
    industry: "Education",
    title: "Admissions and fees",
    summary: "Admission enquiries, applications and fee collection in one system.",
    problem: "Institutes handle admission enquiries, forms and fee collection manually, which slows down admissions and makes follow-up difficult.",
    building: "An admissions and fee management platform that tracks enquiries and applications and keeps fee records and reminders organised.",
    modules: ["Admission enquiries and applications", "Fee structure and collection", "Payment reminders", "Parent and student communication"],
    platforms: ["Web", "Mobile"],
    status: "In development",
    icon: "GraduationCap",
  },
];

export const HOME_WORK = WORK.slice(0, 6);

export function industryMeta(w: { industry: string; title: string; summary: string }) {
  return { title: `${w.industry}: ${w.title}`, description: w.summary };
}
