import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../lib/firebase";
import { APPROACH_DOC, DEFAULT_APPROACH, ApproachPage, ApproachSection } from "../data/approach";

const str = (v: unknown, fallback: string) => (typeof v === "string" ? v : fallback);

// Published /approach content from Firestore, falling back to the built-in defaults.
export function useApproach() {
  const [page, setPage] = useState<ApproachPage>(DEFAULT_APPROACH);

  useEffect(() => {
    const unsub = onSnapshot(
      doc(db, APPROACH_DOC.collection, APPROACH_DOC.id),
      (snap) => {
        const d = snap.data();
        if (!snap.exists() || !d || d.published !== true || !Array.isArray(d.sections) || d.sections.length === 0) {
          setPage(DEFAULT_APPROACH);
          return;
        }
        const sections: ApproachSection[] = d.sections.map((s: any, i: number) => ({
          id: str(s?.id, `s${i}`),
          icon: str(s?.icon, "Circle"),
          title: str(s?.title, ""),
          body: str(s?.body, ""),
        }));
        setPage({
          eyebrow: str(d.eyebrow, DEFAULT_APPROACH.eyebrow),
          title: str(d.title, DEFAULT_APPROACH.title),
          intro: str(d.intro, DEFAULT_APPROACH.intro),
          ctaLabel: str(d.ctaLabel, DEFAULT_APPROACH.ctaLabel),
          ctaLink: str(d.ctaLink, DEFAULT_APPROACH.ctaLink),
          sections,
          metaTitle: str(d.metaTitle, DEFAULT_APPROACH.metaTitle),
          metaDescription: str(d.metaDescription, DEFAULT_APPROACH.metaDescription),
          published: true,
        });
      },
      () => setPage(DEFAULT_APPROACH)
    );
    return () => unsub();
  }, []);

  return page;
}
