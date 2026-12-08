"use client";

import { useState } from "react";
import { giftUrl } from "@/lib/gifts";

const optionClass =
  "rounded-lg border border-rose-200 bg-white px-3 py-2 font-semibold text-slate-800 hover:bg-rose-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700";

export function GiftShare({ id, name }: { id: string; name: string }) {
  const url = giftUrl(id);
  const [supportsNativeShare, setSupportsNativeShare] = useState(false);
  const [showManualCopy, setShowManualCopy] = useState(false);
  const [message, setMessage] = useState("");

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setShowManualCopy(false);
      setMessage("Link copied.");
    } catch {
      setShowManualCopy(true);
      setMessage("Select and copy the link below.");
    }
  }

  async function shareWithDevice() {
    try {
      await navigator.share({ title: name, url });
      setMessage("");
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setMessage("Device sharing is unavailable. You can copy the link or choose another option.");
      }
    }
  }

  return (
    <details
      className="rounded-xl border border-rose-200 bg-rose-50 px-3 text-sm text-slate-800"
      onToggle={(event) => {
        if (event.currentTarget.open) {
          setSupportsNativeShare(typeof navigator.share === "function");
        }
      }}
    >
      <summary
        className="cursor-pointer rounded-lg px-2 py-3 font-bold text-rose-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
        aria-label={`Share gift: ${name}`}
      >
        Share gift
      </summary>
      <div className="flex flex-wrap gap-2 pb-3">
        <button type="button" className={optionClass} onClick={copyLink}>Copy link</button>
        {supportsNativeShare && (
          <button type="button" className={optionClass} onClick={shareWithDevice}>Share via device</button>
        )}
        <a
          className={optionClass}
          href={`https://wa.me/?text=${encodeURIComponent(`${name} – ${url}`)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
        <a
          className={optionClass}
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Facebook
        </a>
      </div>
      <p role="status" className={message ? "pb-3" : "sr-only"}>{message}</p>
      {showManualCopy && (
        <input
          aria-label="Gift link"
          className="mb-3 w-full rounded-lg border border-rose-200 bg-white p-2"
          readOnly
          value={url}
          onFocus={(event) => event.currentTarget.select()}
        />
      )}
    </details>
  );
}
