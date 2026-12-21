import React, { createContext, useContext, useEffect, useState } from "react";
import { DEFAULT_CONFIG, SiteConfig, fetchSiteConfig } from "../lib/siteConfig";

const Ctx = createContext<SiteConfig>(DEFAULT_CONFIG);
export const useSiteConfig = () => useContext(Ctx);

export function SiteConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_CONFIG);

  useEffect(() => {
    let cancelled = false;
    // Wait until the browser is idle so the first paint is never delayed.
    const run = () => { fetchSiteConfig().then((c) => { if (!cancelled) setConfig(c); }, () => {}); };
    const w = window as any;
    const id = w.requestIdleCallback ? w.requestIdleCallback(run, { timeout: 2000 }) : window.setTimeout(run, 300);
    return () => {
      cancelled = true;
      if (w.requestIdleCallback && w.cancelIdleCallback) w.cancelIdleCallback(id); else clearTimeout(id);
    };
  }, []);

  return <Ctx.Provider value={config}>{children}</Ctx.Provider>;
}
