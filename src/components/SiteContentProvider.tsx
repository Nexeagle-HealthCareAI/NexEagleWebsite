"use client";

import { createContext, useContext } from "react";
import { SITE_CONTENT_DEFAULTS, type SiteContent } from "@/lib/siteContent";

// The published site content (src/lib/siteContent.ts), for components that run in the browser. The root layout reads it
// on the server and passes it in, so the browser never calls the CMS.
const Ctx = createContext<SiteContent>(SITE_CONTENT_DEFAULTS);

export function SiteContentProvider({ value, children }: { value: SiteContent; children: React.ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useSiteContent = () => useContext(Ctx);
