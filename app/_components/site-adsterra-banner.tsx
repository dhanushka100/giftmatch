"use client";

import { usePathname } from "next/navigation";
import { AdsterraNativeBanner } from "./adsterra-native-banner";

export function SiteAdsterraBanner() {
  const pathname = usePathname();

  // The homepage has an inline slot. Recovery handles credentials and tokens.
  if (!pathname || ["/", "/reset-password", "/privacy", "/terms", "/contact", "/about"].includes(pathname)) return null;

  return (
    <div className="bg-white px-5">
      <div className="mx-auto max-w-6xl">
        <AdsterraNativeBanner key={pathname} className="has-[>div:not(:empty)]:py-8" />
      </div>
    </div>
  );
}
