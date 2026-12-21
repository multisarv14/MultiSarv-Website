import { useEffect, useState } from "react";
import { DEFAULT_LEGAL, LegalDoc, LegalSlug } from "../data/legal";

// Legal page content from Firestore (legalPages/{slug}, edited in core),
// falling back to the built-in DRAFT text until a page is published there.
export function useLegalPage(slug: LegalSlug) {
  const [doc, setDoc] = useState<LegalDoc>(DEFAULT_LEGAL[slug]);

  useEffect(() => {
    let unsub: (() => void) | undefined;
    let cancelled = false;
    setDoc(DEFAULT_LEGAL[slug]);
    (async () => {
      try {
        const [{ db }, { doc: fsDoc, onSnapshot }] = await Promise.all([
          import("../lib/firebase"),
          import("firebase/firestore"),
        ]);
        if (cancelled) return;
        unsub = onSnapshot(
          fsDoc(db, "legalPages", slug),
          (snap) => {
            const d = snap.data();
            if (snap.exists() && d && d.published !== false && typeof d.contentHtml === "string" && d.contentHtml.trim()) {
              setDoc({
                title: typeof d.title === "string" && d.title ? d.title : DEFAULT_LEGAL[slug].title,
                contentHtml: d.contentHtml,
                lastUpdated: typeof d.lastUpdated === "string" && d.lastUpdated ? d.lastUpdated : DEFAULT_LEGAL[slug].lastUpdated,
                isDraft: false,
              });
            } else {
              setDoc(DEFAULT_LEGAL[slug]);
            }
          },
          () => setDoc(DEFAULT_LEGAL[slug])
        );
      } catch {
        setDoc(DEFAULT_LEGAL[slug]);
      }
    })();
    return () => { cancelled = true; unsub?.(); };
  }, [slug]);

  return doc;
}
