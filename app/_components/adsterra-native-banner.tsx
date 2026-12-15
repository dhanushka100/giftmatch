"use client";

import { useEffect, useRef } from "react";

const adsterraScriptUrl = "https://bauval.org/21/496bbae0bec75ffd82837624aff97f93";
const adsterraContainerId = "container-496bbae0bec75ffd82837624aff97f93";

export function AdsterraNativeBanner({
  className = "",
  dark = false,
  enabled = true,
}: {
  className?: string;
  dark?: boolean;
  enabled?: boolean;
}) {
  // Keep third-party advertising off during recovery unless explicitly re-enabled.
  const active = enabled && process.env.NEXT_PUBLIC_ADSTERRA_ENABLED === "true";
  const adContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = adContainer.current;
    if (!active || !container) return;

    // The provider needs the current page's ad container before it runs.
    const script = document.createElement("script");
    script.async = true;
    script.fetchPriority = "high";
    script.setAttribute("data-cfasync", "false");
    script.src = adsterraScriptUrl;
    container.after(script);

    return () => script.remove();
  }, [active]);

  if (!active) return null;

  return (
    <aside
      aria-label="Advertisement"
      className={`group overflow-hidden ${dark ? "text-purple-200" : "text-slate-600"} ${className}`}
    >
      <p className="mb-3 text-center text-sm group-has-[>div:empty]:hidden">
        Advertisement
      </p>
      <div id={adsterraContainerId} ref={adContainer} />
    </aside>
  );
}
