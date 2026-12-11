// Industries MultiSarv serves. Keep copy general: no product ideas, names or project details.
export interface Industry {
  id: string;
  name: string;
  line: string;
  icon: "Home" | "Car" | "UtensilsCrossed" | "Landmark" | "Users" | "GraduationCap" | "HeartPulse" | "ShoppingBag";
}

export const INDUSTRIES: Industry[] = [
  { id: "housing-communities", name: "Housing & Communities", line: "Technology for communities and the people who manage them.", icon: "Home" },
  { id: "automotive", name: "Automotive", line: "Digital tools for vehicle services and workshops.", icon: "Car" },
  { id: "food-delivery", name: "Food & Delivery", line: "Technology that connects businesses with their customers.", icon: "UtensilsCrossed" },
  { id: "financial-services", name: "Financial Services", line: "Reliable software for managing money and records.", icon: "Landmark" },
  { id: "recruitment-hr", name: "Recruitment & HR", line: "Systems that help organisations manage their people.", icon: "Users" },
  { id: "education", name: "Education", line: "Digital solutions for institutes, teachers and learners.", icon: "GraduationCap" },
  { id: "healthcare", name: "Healthcare", line: "Secure technology for care providers and patients.", icon: "HeartPulse" },
  { id: "retail", name: "Retail", line: "Software that helps retailers serve customers better.", icon: "ShoppingBag" },
];
