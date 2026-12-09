"use client";

import { useEffect, useRef } from "react";

export const adsterraScriptUrl = "https://bauval.org/21/496bbae0bec75ffd82837624aff97f93";
export const adsterraContainerId = "container-496bbae0bec75ffd82837624aff97f93";

export function AdsterraNativeBanner({
  className = "",
  dark = false,
  enabled = true,
}: {
  className?: string;
  dark?: boolean;
  enabled?: boolean;
}) {
  const adContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = adContainer.current;
    if (!enabled || !container) return;

    // The provider needs the current page's ad container before it runs.
    const script = document.createElement("script");
    script.async = true;
    script.fetchPriority = "high";
    script.setAttribute("data-cfasync", "false");
    script.src = adsterraScriptUrl;
    container.after(script);

    return () => script.remove();
  }, [enabled]);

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
