import logoRealtySarv from "../assets/images/logo-realtysarv.webp";
import logoSocietySarv from "../assets/images/logo-societysarv.webp";
import logoHRSarv from "../assets/images/logo-hrsarv.webp";
import logoFinSarv from "../assets/images/logo-finsarv.webp";
import logoEduSarv from "../assets/images/logo-edusarv.webp";
import logoHealthSarv from "../assets/images/logo-healthsarv.webp";
import logoRealtyConnect from "../assets/images/logo-realtyconnect.webp";
import logoOnlineSarv from "../assets/images/logo-onlinesarv.webp";
import logoDomainLink from "../assets/images/logo-domainlink.webp";

// Product data is kept only for the per-product privacy policy pages
// (/privacy/:id) that published apps link to. Products are not shown on the site.
import { ProductDetails } from "../types";

export const ALL_PRODUCTS: ProductDetails[] = [
  {
    id: "realtysarv",
    name: "RealtySarv",
    logoUrl: logoRealtySarv,
  },
  {
    id: "societysarv",
    name: "SocietySarv",
    logoUrl: logoSocietySarv,
  },
  {
    id: "hrsarv",
    name: "HRSarv",
    logoUrl: logoHRSarv,
  },
  {
    id: "finsarv",
    name: "FinSarv",
    logoUrl: logoFinSarv,
  },
  {
    id: "edusarv",
    name: "EduSarv",
    logoUrl: logoEduSarv,
  },
  {
    id: "healthsarv",
    name: "HealthSarv",
    logoUrl: logoHealthSarv,
  },
  {
    id: "realtyconnect",
    name: "RealtyConnect",
    logoUrl: logoRealtyConnect,
  },
  {
    id: "onlinesarv",
    name: "OnlineSarv.com",
    logoUrl: logoOnlineSarv,
  },
  {
    id: "domainlink",
    name: "DomainLink.in",
    logoUrl: logoDomainLink,
  },
  {
    id: "garageguru",
    name: "Garage Guru",
  },
  {
    id: "cookiq",
    name: "CookIQ",
  },
  {
    id: "tubeiq",
    name: "TubeIQ",
  },
  {
    id: "noai",
    name: "NOAI",
  }
];

// Per-product privacy policy content
export interface ProductPrivacyInfo {
  dataCollected: string[];
  permissions?: string[];
  dataSharingPolicy: string;
  dataRetention: string;
  specificNote?: string;
  effectiveDate?: string;
  lastUpdated?: string;
  policySections?: {
    heading: string;
    paragraphs?: string[];
    items?: string[];
  }[];
}

export const PRODUCT_PRIVACY_DATA: Record<string, ProductPrivacyInfo> = {
  realtysarv: {
    dataCollected: ["Client names and corporate contact details", "Property inquiry and broker assignment records", "Sales pipeline stages and lead scoring metadata", "In-app PDF interaction logs"],
    dataSharingPolicy: "No data is shared with external marketing agencies. Broker records are visible only within the subscribed organization's workspace.",
    dataRetention: "Client and broker records are retained as long as the subscription is active, plus 12 months after termination for audit purposes.",
    specificNote: "All financial and contact data is stored under SSL-encrypted Firestore collections with role-based access rules."
  },
  societysarv: {
    dataCollected: [
      "Flat/unit number, resident name, contact number, email address, ownership status (Owner/Tenant), and vehicle registration details",
      "Maintenance bills, bill periods, dues amounts, payment status, payment receipts, payment mode (UPI/Cash/Bank Transfer), and society expense records",
      "Visitor names, vehicle numbers, entry/exit timestamps, destination flat numbers, visitor categories, and visitor passcodes",
      "Helpdesk issue descriptions, maintenance ticket categories, and ticket resolution statuses",
      "App crash logs, device model, operating system version, and general telemetry used for performance monitoring and bug fixes"
    ],
    permissions: [
      "INTERNET – to sync society records, notices, and payment statuses",
      "STORAGE / MEDIA – to save and download PDF receipts, financial balance sheet reports, and maintenance statements",
      "CAMERA (Optional) – to scan visitor passes or attach photos to maintenance complaints"
    ],
    dataSharingPolicy: "We do not sell, rent, or trade personal information to third parties or advertisers. Authorized Society Management Committee members may view unit ledgers, payment statuses, and visitor logs for administrative audits. Information may also be disclosed when required by applicable Indian laws, cooperative housing society regulations, or law enforcement requests.",
    dataRetention: "Society administrators may request account closure and deletion of a resident profile when the resident moves out. Other society records are retained as needed for society administration, accounting, security, and legal compliance.",
    specificNote: "Society data, accounting ledgers, and visitor logs are stored using local on-device databases (Room SQLite) and protected cloud backends with encryption in transit and at rest.",
    effectiveDate: "August 18, 2026",
    lastUpdated: "August 18, 2026",
    policySections: [
      {
        heading: "Policy Overview",
        paragraphs: ["SocietySarv (\"we\", \"our\", or \"us\") is dedicated to protecting the privacy and personal data of housing society residents, management committee members, accounting staff, and security personnel using the SocietySarv Android application."]
      },
      {
        heading: "How We Use Your Information",
        paragraphs: ["We use the collected information exclusively for housing society administrative purposes."],
        items: [
          "Generating and maintaining society maintenance bills, ledgers, and payment receipts.",
          "Facilitating secure UPI payment QR generation and payment tracking.",
          "Authorizing and logging visitor entries at the security gate.",
          "Routing and resolving resident helpdesk complaints.",
          "Publishing society circulars, notices, and financial balance sheets.",
          "Providing English, Hindi, and Marathi localization according to user preference."
        ]
      },
      {
        heading: "Data Storage & Local Persistence",
        paragraphs: ["Society data, accounting ledgers, and visitor logs are securely stored using local on-device databases (Room SQLite) and protected cloud backends with industry-standard encryption in transit and at rest."]
      },
      {
        heading: "Data Security",
        paragraphs: ["We implement strict administrative, technical, and physical security measures to safeguard personal data against unauthorized access, loss, alteration, or misuse."]
      },
      {
        heading: "User Rights & Data Deletion",
        paragraphs: ["Residents and society administrators may access, update, or correct personal and flat details. Residents may request account closure and deletion of their resident profile upon moving out of the society. Data deletion requests can be submitted using the contact details below."]
      },
      {
        heading: "Children's Privacy",
        paragraphs: ["SocietySarv is intended for adult residents, property owners, and housing society personnel. We do not knowingly collect personal information from children under 13."]
      },
      {
        heading: "Changes to This Privacy Policy",
        paragraphs: ["We may periodically update this Privacy Policy. Any modifications will be posted on this page with an updated Last Updated date."]
      },
      {
        heading: "Contact Us",
        paragraphs: ["For questions, concerns, or requests regarding this Privacy Policy or data handling in SocietySarv, contact the SocietySarv Team at support@multisarv.com."]
      }
    ]
  },
  hrsarv: {
    dataCollected: ["Employee personal details, designation, and department", "Biometric and GPS geo-fenced attendance timestamps", "Leave applications and approval records", "Salary, bonus, and tax ledger data"],
    permissions: ["ACCESS_FINE_LOCATION – for GPS geo-fenced attendance check-in validation"],
    dataSharingPolicy: "HR and payroll data is confidential and never shared outside the organization. Government statutory filings are the sole exception where data export is permitted.",
    dataRetention: "Employee records and payroll data are retained for a minimum of 7 years for statutory compliance.",
    specificNote: "Salary and tax data is encrypted at rest and in transit."
  },
  finsarv: {
    dataCollected: ["Business invoices, ledger entries, and GST return records", "Client and vendor contact information", "Bank transaction references and reconciliation data", "Digital signature and company seal metadata"],
    dataSharingPolicy: "Financial records are never shared with third parties. GST portal submissions are performed only at the direction of the subscribing organization.",
    dataRetention: "All accounting records are retained for a minimum of 8 years per GST and statutory audit requirements.",
    specificNote: "Double-entry ledger data and tax records are protected with end-to-end encryption."
  },
  edusarv: {
    dataCollected: ["Student admission details and academic records", "Parent and guardian contact information", "Attendance, exam scores, and report card data", "GPS-based school bus live location data (parents' devices)"],
    permissions: ["ACCESS_FINE_LOCATION – for real-time school bus GPS tracking visible to parents"],
    dataSharingPolicy: "Student data is accessible only to authorized school administrators, teachers, and respective parents/guardians. No data is shared with advertisers.",
    dataRetention: "Academic and student records are retained for the duration of enrollment plus 5 years post-graduation.",
    specificNote: "Student health or special needs data, if recorded, is handled with highest confidentiality and visible only to authorized medical/administrative staff."
  },
  healthsarv: {
    dataCollected: ["Patient name, contact details, and medical history", "Prescription records and diagnosis notes", "OPD queue and appointment scheduling logs", "Pharmacy billing and inventory transaction data"],
    dataSharingPolicy: "Patient health records are strictly confidential and are never shared outside the subscribed clinic or hospital without explicit patient consent.",
    dataRetention: "Patient medical records are retained for a minimum of 7 years as mandated by medical regulation guidelines.",
    specificNote: "All patient data is encrypted with AES-256 at rest and TLS in transit. Only authenticated medical personnel can access records."
  },
  realtyconnect: {
    dataCollected: ["Verified broker identity and professional credentials", "Property listings, inventory, and commission structures", "Buyer inquiry and match logs", "Secure in-app chat message metadata"],
    dataSharingPolicy: "Broker profiles are shared within the verified RealtyConnect network only. No personal contact details are exposed publicly without consent.",
    dataRetention: "Broker and listing records are retained while the account is active, plus 6 months post-deactivation for dispute resolution.",
    specificNote: "Commission agreements and financial settlement data are handled with encrypted escrow log protection."
  },
  onlinesarv: {
    dataCollected: ["Search queries and service category preferences", "Geolocation coordinates during active browsing sessions", "Customer phone numbers for quote dispatching", "Merchant catalog and verified credential profiles"],
    permissions: ["ACCESS_COARSE_LOCATION and ACCESS_FINE_LOCATION – used only to find nearby local service providers while the app is in active foreground use"],
    dataSharingPolicy: "Geolocation data is not stored permanently and is used only in real-time to surface local results. Merchant contact details are shared only with consenting customers.",
    dataRetention: "Search and location session data is discarded at session close. Quote request data is retained for 90 days.",
    specificNote: "Geolocation is requested only during active foreground usage and is never polled, tracked, or cached in the background."
  },
  domainlink: {
    dataCollected: ["Domain registrant name, email, and contact address (WHOIS)", "Hosting account credentials and server configuration settings", "DNS records and SSL certificate renewal metadata", "Business email mailbox configurations"],
    dataSharingPolicy: "WHOIS registrant data is submitted to ICANN-accredited registrars as required by domain registration regulations. No hosting data is shared with advertisers.",
    dataRetention: "Hosting and domain records are retained for the duration of service and 1 year post-expiry for recovery purposes.",
    specificNote: "Business email content is stored on isolated IMAP/POP3 servers with TLS encryption. DomainLink staff cannot access mailbox content."
  },
  garageguru: {
    dataCollected: ["Customer name, mobile number, and address", "Vehicle registration number, make, model, fuel type, odometer reading, service history, and inspection reports", "Service estimates, labor charges, spare parts pricing, payment modes, discounts, and cashbook expenses", "Team member profiles, assigned roles, and access credentials"],
    permissions: ["android.permission.CAMERA – to scan vehicle QR codes and barcodes and capture vehicle intake inspection photos", "READ_EXTERNAL_STORAGE / WRITE_EXTERNAL_STORAGE – to save, export, and download PDF invoices, estimates, and local backup files", "INTERNET / ACCESS_NETWORK_STATE – to process AI vehicle diagnostic queries and verify connectivity"],
    dataSharingPolicy: "Garage Guru does not sell, rent, leak, or share garage customer records, vehicle databases, or financial revenue figures with third parties or competitors. Invoices shared through WhatsApp or SMS are transmitted directly using the device's native sharing capabilities.",
    dataRetention: "Information remains stored locally in the app for as long as the garage user maintains the application on their device. Garage owners can edit or delete individual job cards, customers, or invoices at any time. Clearing app data or uninstalling the app permanently removes all locally stored records.",
    specificNote: "Customer profiles, job cards, and billing logs are stored in an encrypted local Room database. Vehicle symptom inputs sent to the AI Diagnostic Assistant are processed without personal customer details such as names or phone numbers.",
    effectiveDate: "August 12, 2026",
    lastUpdated: "August 12, 2026",
    policySections: [
      {
        heading: "Policy Overview",
        paragraphs: ["Powered by MultiSarv, Garage Guru is an all-in-one garage and auto repair management platform designed for garages, auto service centers, workshops, and independent mechanics.", "This Privacy Policy explains how the Garage Guru mobile application collects, uses, stores, and safeguards information entered by garage owners and users. By using Garage Guru, you agree to the collection and use of information in accordance with this Privacy Policy."]
      },
      {
        heading: "How Information Is Used",
        paragraphs: ["Data entered into Garage Guru is used exclusively to facilitate day-to-day garage operations."],
        items: ["Creating job cards, digital repair estimates, and GST/Non-GST invoices for vehicle owners.", "Assisting mechanics with AI-powered diagnostic recommendations.", "Assigning repair tasks and tracking service status within workshops.", "Generating business analytics, daily income/expense summaries, and service reports."]
      },
      {
        heading: "Data Ownership & Security",
        paragraphs: ["All customer profiles, job cards, and billing logs are saved securely in an encrypted local database (Room) on the device.", "We do not sell, rent, leak, or share any garage's customer records, vehicle database, or financial revenue figures with third parties or competitors. Each garage's data remains private to them.", "Vehicle symptom inputs sent to the AI Diagnostic Assistant are processed without personal customer details such as names or phone numbers."]
      },
      {
        heading: "Data Sharing & External Links",
        paragraphs: ["Garage Guru does not host third-party advertisements or sell user tracking profiles. Information is shared only when explicitly initiated by the garage user.", "Invoices and estimates shared via WhatsApp or SMS are transmitted directly using the device's native sharing capabilities."]
      },
      {
        heading: "Children's Privacy",
        paragraphs: ["Garage Guru is a professional enterprise application for automotive businesses and adults. It is not intended for or directed toward children under 13 years of age."]
      },
      {
        heading: "Policy Updates",
        paragraphs: ["We may update this Privacy Policy from time to time to reflect new app capabilities or compliance requirements. Updates will be effective immediately upon publication of the updated policy."]
      }
    ]
  },
  cookiq: {
    dataCollected: ["User-created recipe catalogs and ingredient lists", "Pantry item depletion preferences and shopping cart data", "Food preference profiles and dietary filters", "Household shared grocery lists across devices"],
    permissions: ["CAMERA – to scan recipe books or grocery product barcodes", "WRITE_EXTERNAL_STORAGE – to export grocery shopping lists to PDF documents"],
    dataSharingPolicy: "Cooking and pantry data is private to the user account. No food preference or shopping data is shared with third-party advertisers.",
    dataRetention: "Recipe and pantry data is retained while the account is active and permanently deleted within 30 days of account closure.",
    specificNote: "Cooking lists and preferences remain localized on the user's secure account space and are not used for any advertising profiling."
  },
  tubeiq: {
    dataCollected: ["Saved video titles, descriptions, and keyword research notes", "Performance prediction keywords and content concept drafts", "Competitor metadata analysis logs", "CTR forecasting session data"],
    permissions: ["INTERNET – to synchronize metadata trends and video performance statistics", "POST_NOTIFICATIONS – for performance alert dispatches"],
    dataSharingPolicy: "TubeIQ connects with public statistical services for trend data. No sensitive personal accounts, credentials, or video passwords are accessed or recorded.",
    dataRetention: "Video research notes and keyword logs are retained while the account is active.",
    specificNote: "TubeIQ does not request access to your YouTube or social media account credentials at any point."
  },
  noai: {
    dataCollected: ["Worker and customer identity verification documents", "Task request details, location, and completion logs", "Wallet transaction and payment records", "In-app chat communication metadata", "Worker skill profiles and ratings"],
    dataSharingPolicy: "Identity verification data is used solely for platform safety checks. Payment data is processed via secured payment gateways and never stored in plaintext.",
    dataRetention: "Transaction records are retained for 7 years for financial compliance. Task and rating history is retained while the account is active.",
    specificNote: "NOAI connects people with verified workers. All identity documents submitted for verification are encrypted and accessible only to authorized compliance reviewers."
  }
};
