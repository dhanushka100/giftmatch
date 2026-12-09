"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  AdsterraNativeBanner,
  adsterraContainerId,
  adsterraScriptUrl,
} from "./adsterra-native-banner";

const recoveryBannerDocument = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="referrer" content="origin">
  <style>body { margin: 0; }</style>
</head>
<body>
  <div id="${adsterraContainerId}"></div>
  <script>
    const slot = document.getElementById("${adsterraContainerId}");
    new ResizeObserver(() => {
      const height = Math.ceil(slot.getBoundingClientRect().height);
      window.parent.postMessage({ type: "giftly-adsterra-height", height }, "*");
    }).observe(slot);
  </script>
  <script async fetchpriority="high" data-cfasync="false" src="${adsterraScriptUrl}"></script>
</body>
</html>`;

function RecoveryPageAdvertisement() {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    function updateHeight(event: MessageEvent) {
      const message = event.data;
      if (
        event.source === frame?.contentWindow &&
        event.origin === "null" &&
        message?.type === "giftly-adsterra-height" &&
        Number.isInteger(message.height) &&
        message.height >= 0
      ) {
        setHeight(Math.min(message.height, 640));
      }
    }

    window.addEventListener("message", updateHeight);
    if (!frame.srcdoc) frame.srcdoc = recoveryBannerDocument;
    return () => window.removeEventListener("message", updateHeight);
  }, []);

  return (
    <aside aria-label="Advertisement" aria-hidden={!height} className={height ? "py-8" : undefined}>
      {height > 0 && <p className="mb-3 text-center text-sm text-slate-600">Advertisement</p>}
      <div className="relative overflow-hidden" style={{ height }}>
        <iframe
          ref={frameRef}
          title="Adsterra Native Banner"
          sandbox="allow-scripts"
          tabIndex={height ? undefined : -1}
          className="absolute inset-0 w-full border-0"
          style={{ height: height || 320 }}
        />
      </div>
    </aside>
  );
}

export function SiteAdsterraBanner() {
  const pathname = usePathname();
  // The homepage places its banner between the gift listings and journal links.
  if (!pathname || pathname === "/") return null;

  return (
    <div className="bg-white px-5">
      <div className="mx-auto max-w-6xl">
        {pathname === "/reset-password" ? (
          <RecoveryPageAdvertisement />
        ) : (
          <AdsterraNativeBanner key={pathname} className="has-[>div:not(:empty)]:py-8" />
        )}
      </div>
    </div>
  );
}
