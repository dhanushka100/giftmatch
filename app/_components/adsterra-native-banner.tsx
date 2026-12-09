"use client";

import { useEffect, useRef, useState } from "react";

const bannerDocument = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>body { margin: 0; }</style>
</head>
<body>
  <script async fetchpriority="high" data-cfasync="false" src="https://bauval.org/21/496bbae0bec75ffd82837624aff97f93"></script>
  <div id="container-496bbae0bec75ffd82837624aff97f93"></div>
  <script>
    const container = document.getElementById('container-496bbae0bec75ffd82837624aff97f93');
    new ResizeObserver(() => {
      const height = Math.ceil(container.getBoundingClientRect().height);
      window.parent.postMessage({ type: 'giftly-native-banner-size', height }, '*');
    }).observe(container);
  </script>
</body>
</html>`;

export function AdsterraNativeBanner() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    function updateHeight(event: MessageEvent) {
      const banner = event.data;
      if (
        event.source === iframe?.contentWindow &&
        event.origin === "null" &&
        banner?.type === "giftly-native-banner-size" &&
        Number.isInteger(banner.height) &&
        banner.height >= 0
      ) {
        setHeight(Math.min(banner.height, 640));
      }
    }

    window.addEventListener("message", updateHeight);
    // Start the embed after the size listener is ready, including cached loads.
    if (!iframe.srcdoc) iframe.srcdoc = bannerDocument;

    return () => window.removeEventListener("message", updateHeight);
  }, []);

  return (
    <aside
      aria-label="Advertisement"
      aria-hidden={height === 0}
      className={height ? "my-10 border-y border-orange-200 py-5" : undefined}
    >
      {height > 0 && (
        <p className="mb-3 text-center text-sm text-stone-600">Advertisement</p>
      )}
      <div className="relative overflow-hidden" style={{ height }}>
        <iframe
          ref={iframeRef}
          title="Adsterra Native Banner"
          sandbox="allow-scripts"
          loading="lazy"
          tabIndex={height ? undefined : -1}
          className="absolute inset-0 block w-full border-0"
          style={{ height: height || 320 }}
        />
      </div>
    </aside>
  );
}
