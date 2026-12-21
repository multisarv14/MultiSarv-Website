import { useEffect, useState } from "react";
import { DEFAULT_DOMAINS, DEFAULT_HOME, HomeContent, HomeDomain, mergeHome } from "../data/homeContent";

// Home content: defaults render instantly (and are prerendered); published content from
// Firestore replaces them once loaded. Firebase is imported lazily to keep it out of the
// main bundle. Any error keeps the defaults.
export function useHomeContent() {
  const [home, setHome] = useState<HomeContent>(DEFAULT_HOME);
  const [domains, setDomains] = useState<HomeDomain[]>(DEFAULT_DOMAINS);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [{ db }, fs] = await Promise.all([import("../lib/firebase"), import("firebase/firestore")]);
        const [pageSnap, domainSnap] = await Promise.all([
          fs.getDoc(fs.doc(db, "cmsPages", "home")),
          fs.getDocs(fs.query(fs.collection(db, "domains"), fs.where("status", "==", "published"))),
        ]);
        if (cancelled) return;
        if (pageSnap.exists() && pageSnap.data().status === "published") {
          setHome(mergeHome(pageSnap.data().sections));
        }
        const list: HomeDomain[] = [];
        domainSnap.forEach((d) => {
          const x = d.data();
          if (typeof x.name === "string" && x.name) {
            list.push({ id: d.id, name: x.name, line: typeof x.line === "string" ? x.line : "", order: Number(x.order) || 0 });
          }
        });
        if (list.length) setDomains(list.sort((a, b) => a.order - b.order));
      } catch (err) {
        console.error("Home content load failed, using defaults:", err);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  return { home, domains };
}

// Admin only: writes the default Home sections and domains to Firestore (skips existing docs).
export async function seedHomeDefaults(): Promise<{ created: number; skipped: number }> {
  const [{ db }, fs] = await Promise.all([import("../lib/firebase"), import("firebase/firestore")]);
  const now = new Date().toISOString();
  let created = 0;
  let skipped = 0;
  const pageRef = fs.doc(db, "cmsPages", "home");
  if ((await fs.getDoc(pageRef)).exists()) skipped++;
  else {
    await fs.setDoc(pageRef, { status: "published", sections: DEFAULT_HOME, updatedAt: now });
    created++;
  }
  for (const d of DEFAULT_DOMAINS) {
    const ref = fs.doc(db, "domains", d.id);
    if ((await fs.getDoc(ref)).exists()) { skipped++; continue; }
    await fs.setDoc(ref, { name: d.name, line: d.line, order: d.order, status: "published", updatedAt: now });
    created++;
  }
  return { created, skipped };
}
