import React from "react";
import { useSiteConfig } from "../hooks/useSiteConfig";
import SmartLink from "./SmartLink";

export default function AnnouncementBar() {
  const { announcement: a } = useSiteConfig();
  if (!a.enabled) return null;
  return (
    <div role="region" aria-label="Announcement" className="bg-blue-700 text-white text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
        <span>{a.text}</span>
        {a.link && (
          <SmartLink to={a.link.path} className="font-semibold underline underline-offset-2 hover:text-cyan-200">
            {a.link.label}
          </SmartLink>
        )}
      </div>
    </div>
  );
}
