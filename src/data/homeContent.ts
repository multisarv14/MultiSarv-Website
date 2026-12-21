// Home page content. Every text and image below can be edited from core and is stored in
// Firestore: cmsPages/home (sections) and domains/{id}. These defaults are shown until
// published content loads, and are what gets seeded into Firestore.
// Keep copy general: no products, prices, numbers, customers, "live" badges or real estate.
import { INDUSTRIES } from "./industries";

export interface HomeContent {
  hero: {
    eyebrow: string;
    headline: string;
    subtext: string;
    primaryLabel: string;
    secondaryLabel: string;
    imageUrl: string;
    imageAlt: string;
  };
  domains: { kicker: string; title: string; intro: string };
  approach: { kicker: string; title: string; points: { title: string; text: string }[] };
  cta: { title: string; text: string };
}

export interface HomeDomain {
  id: string;
  name: string;
  line: string;
  order: number;
}

export const DEFAULT_HOME: HomeContent = {
  hero: {
    eyebrow: "We are building",
    headline: "Building the business software platform India has been waiting for.",
    subtext: "We are building simple, reliable software for the way Indian businesses work.",
    primaryLabel: "Get early access",
    secondaryLabel: "Contact us",
    imageUrl: "",
    imageAlt: "",
  },
  domains: {
    kicker: "What we build",
    title: "Software for the domains that run India",
    intro: "We are building technology for organisations across a wide range of sectors.",
  },
  approach: {
    kicker: "Our approach",
    title: "How we are building",
    points: [
      { title: "Start with the problem", text: "We begin by understanding how people actually work." },
      { title: "Keep it simple", text: "We are building tools that are easy to learn and quick to use." },
      { title: "Build to last", text: "Security, reliability and clear data ownership come first." },
      { title: "Improve with you", text: "We listen to early users and improve in small, steady steps." },
    ],
  },
  cta: {
    title: "Be among the first to try it",
    text: "Leave your details and we will contact you when early access opens.",
  },
};

export const DEFAULT_DOMAINS: HomeDomain[] = INDUSTRIES.map((i, idx) => ({
  id: i.id,
  name: i.name,
  line: i.line,
  order: idx + 1,
}));

const str = (v: unknown, fallback: string) => (typeof v === "string" ? v : fallback);

// Merge a Firestore document over the defaults so a missing or partial field never breaks the page.
export function mergeHome(raw: any): HomeContent {
  const d = DEFAULT_HOME;
  const h = raw?.hero ?? {};
  const dm = raw?.domains ?? {};
  const ap = raw?.approach ?? {};
  const c = raw?.cta ?? {};
  const points = Array.isArray(ap.points)
    ? ap.points
        .filter((p: any) => p && typeof p.title === "string" && typeof p.text === "string")
        .slice(0, 6)
    : d.approach.points;
  return {
    hero: {
      eyebrow: str(h.eyebrow, d.hero.eyebrow),
      headline: str(h.headline, d.hero.headline) || d.hero.headline,
      subtext: str(h.subtext, d.hero.subtext),
      primaryLabel: str(h.primaryLabel, d.hero.primaryLabel) || d.hero.primaryLabel,
      secondaryLabel: str(h.secondaryLabel, d.hero.secondaryLabel) || d.hero.secondaryLabel,
      imageUrl: str(h.imageUrl, ""),
      imageAlt: str(h.imageAlt, ""),
    },
    domains: {
      kicker: str(dm.kicker, d.domains.kicker),
      title: str(dm.title, d.domains.title),
      intro: str(dm.intro, d.domains.intro),
    },
    approach: {
      kicker: str(ap.kicker, d.approach.kicker),
      title: str(ap.title, d.approach.title),
      points: points.length ? points : d.approach.points,
    },
    cta: { title: str(c.title, d.cta.title), text: str(c.text, d.cta.text) },
  };
}
