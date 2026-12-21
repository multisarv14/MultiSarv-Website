import React from "react";
import {
  Activity, Award, BarChart3, Bot, Briefcase, Car, Cloud, Code, Cpu, Database, Eye, GraduationCap, Globe,
  Hammer, HeartPulse, Home, Landmark, Layers, LifeBuoy, PenTool, Rocket, Search, Shield, ShoppingBag,
  Sliders, Smartphone, UtensilsCrossed, Users,
} from "lucide-react";

// Icons the admin can pick for services, capabilities, process steps, industries and About cards.
export const ICONS = {
  Activity, Award, BarChart3, Bot, Briefcase, Car, Cloud, Code, Cpu, Database, Eye, GraduationCap, Globe,
  Hammer, HeartPulse, Home, Landmark, Layers, LifeBuoy, PenTool, Rocket, Search, Shield, ShoppingBag,
  Sliders, Smartphone, UtensilsCrossed, Users,
} as const;

export const ICON_NAMES = Object.keys(ICONS);

export default function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = (ICONS as Record<string, React.ComponentType<{ className?: string }>>)[name] ?? Code;
  return <Cmp className={className} />;
}
