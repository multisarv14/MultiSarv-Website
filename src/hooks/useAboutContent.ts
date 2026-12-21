import { useEffect, useState } from "react";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photoUrl?: string;
  photoAlt?: string;
  order?: number;
}

export interface AboutContent {
  story: string[];
  mission: string;
  vision: string;
}

export const DEFAULT_ABOUT: AboutContent = {
  story: [
    "MultiSarv was founded to bring dependable, professional software to Indian businesses of every size. Global software rarely fits India's local regulatory, language and operational needs, and we build technology that does.",
    "We are based in Pune and build web, mobile, cloud and AI solutions for organisations across industries, on Google Cloud and Firebase.",
  ],
  vision: "To make secure, professional business software accessible to startups and established companies alike.",
  mission: "To replace fragile, hard-to-maintain systems with secure, low-maintenance cloud software that Indian businesses of every size can afford.",
};

// Used until the owner publishes a founder from core. No other person is ever listed.
export const DEFAULT_FOUNDER: TeamMember = { id: "founder", name: "Mr. Mukesh", role: "Founder" };

// About page content from the publicContent mirror (written by core on Publish).
// Only members the owner marked "visible on website" exist in the mirror.
// Falls back to the built-in text if the mirror is empty or unreachable.
export function useAboutContent() {
  const [about, setAbout] = useState<AboutContent>(DEFAULT_ABOUT);
  const [team, setTeam] = useState<TeamMember[]>([]);

  useEffect(() => {
    let unsubs: Array<() => void> = [];
    let cancelled = false;
    (async () => {
      try {
        const [{ doc, collection, onSnapshot }, { db }] = await Promise.all([
          import("firebase/firestore"),
          import("../lib/firebase"),
        ]);
        if (cancelled) return;
        unsubs.push(
          onSnapshot(
            doc(db, "publicContent", "about"),
            (snap) => {
              const d = snap.data();
              if (!d) return setAbout(DEFAULT_ABOUT);
              const story = Array.isArray(d.story)
                ? d.story.filter((s: unknown) => typeof s === "string" && s.trim())
                : typeof d.story === "string" && d.story.trim() ? [d.story] : [];
              setAbout({
                story: story.length ? story : DEFAULT_ABOUT.story,
                mission: typeof d.mission === "string" && d.mission.trim() ? d.mission : DEFAULT_ABOUT.mission,
                vision: typeof d.vision === "string" && d.vision.trim() ? d.vision : DEFAULT_ABOUT.vision,
              });
            },
            () => setAbout(DEFAULT_ABOUT)
          )
        );
        unsubs.push(
          onSnapshot(
            collection(db, "publicTeam"),
            (snap) => {
              const list: TeamMember[] = [];
              snap.forEach((m) => {
                const d = m.data();
                if (typeof d.name === "string" && d.name.trim() && d.visible !== false) {
                  list.push({
                    id: m.id,
                    name: d.name,
                    role: typeof d.role === "string" ? d.role : "",
                    photoUrl: typeof d.photoUrl === "string" ? d.photoUrl : undefined,
                    photoAlt: typeof d.photoAlt === "string" ? d.photoAlt : undefined,
                    order: typeof d.order === "number" ? d.order : 999,
                  });
                }
              });
              list.sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
              setTeam(list);
            },
            () => setTeam([])
          )
        );
      } catch {
        /* keep defaults */
      }
    })();
    return () => {
      cancelled = true;
      unsubs.forEach((u) => u());
    };
  }, []);

  const isFounder = (m: TeamMember) => m.role.trim().toLowerCase() === "founder";
  // Exactly one founder is ever shown; other founder-role entries are ignored.
  const founder = team.find(isFounder) ?? DEFAULT_FOUNDER;
  const others = team.filter((m) => !isFounder(m));

  return { about, founder, others };
}
