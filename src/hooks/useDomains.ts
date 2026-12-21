import { useEffect, useState } from "react";
import { DEFAULT_DOMAINS, Domain } from "../data/domains";

// Published domains from Firestore, ordered by `order`. Returns null while loading.
// Falls back to the built-in placeholders only if the collection is empty (not yet
// seeded) or cannot be read; if domains exist but are all hidden, the list is empty.
// Firebase is imported lazily so the SDK stays out of the main bundle.
export function useDomains() {
  const [domains, setDomains] = useState<Domain[] | null>(null);

  useEffect(() => {
    let unsub: (() => void) | undefined;
    let cancelled = false;

    (async () => {
      try {
        const [{ db }, { collection, onSnapshot, query, where }] = await Promise.all([
          import("../lib/firebase"),
          import("firebase/firestore"),
        ]);
        if (cancelled) return;
        unsub = onSnapshot(
          query(collection(db, "domains"), where("published", "==", true)),
          (snapshot) => {
            const list: Domain[] = [];
            snapshot.forEach((d) => {
              const data = d.data();
              if (typeof data.name !== "string" || !data.name.trim()) return;
              list.push({
                id: d.id,
                name: data.name,
                description: typeof data.description === "string" ? data.description : "",
                icon: typeof data.icon === "string" ? data.icon : "",
                order: typeof data.order === "number" ? data.order : Number.MAX_SAFE_INTEGER,
                published: true,
              });
            });
            list.sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
            setDomains(snapshot.empty ? DEFAULT_DOMAINS : list);
          },
          () => setDomains(DEFAULT_DOMAINS)
        );
      } catch {
        if (!cancelled) setDomains(DEFAULT_DOMAINS);
      }
    })();

    return () => {
      cancelled = true;
      unsub?.();
    };
  }, []);

  return domains;
}
