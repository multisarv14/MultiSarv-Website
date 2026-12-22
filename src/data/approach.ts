// Default content for /approach. Used until the page is edited and published
// from core (Firestore: sitePages/approach). Keep claims limited to what is true
// today: no uptime figures, customer counts, awards or certifications.
export interface ApproachSection {
  id: string;
  icon: string; // lucide icon name, e.g. "KeyRound"
  title: string;
  body: string;
}

export interface ApproachPage {
  eyebrow: string;
  title: string; // the page's single H1
  intro: string;
  ctaLabel: string; // button text; empty hides the button
  ctaLink: string; // internal path such as "/contact"
  sections: ApproachSection[];
  metaTitle: string;
  metaDescription: string;
  published: boolean;
}

export const APPROACH_DOC = { collection: "sitePages", id: "approach" } as const;

export const DEFAULT_APPROACH: ApproachPage = {
  eyebrow: "Our approach",
  title: "How we build software",
  intro: "The principles we are building MultiSarv around.",
  ctaLabel: "Talk to us",
  ctaLink: "/contact",
  sections: [
    {
      id: "one-login",
      icon: "KeyRound",
      title: "One login across everything we build",
      body: "Our goal is a single login that works across everything we build, so you do not need a new password for each app.",
    },
    {
      id: "india-first",
      icon: "Languages",
      title: "India-first",
      body: "We are an India-based company building for people in India. Marathi, Hindi and English are the languages we are working towards.",
    },
    {
      id: "secure",
      icon: "ShieldCheck",
      title: "Secure by design",
      body: "We build on Google Cloud, give each person access only to what their role needs, and encrypt data while it travels between your device and our servers.",
    },
    {
      id: "simple",
      icon: "Smile",
      title: "Simple to use",
      body: "We aim for clear screens and plain words, so that software is easy to pick up.",
    },
  ],
  metaTitle: "Our Approach — MultiSarv",
  metaDescription: "How MultiSarv builds software: one login, India-first languages, secure by design and simple to use.",
  published: true,
};
