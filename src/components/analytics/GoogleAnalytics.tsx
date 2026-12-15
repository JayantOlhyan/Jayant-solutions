"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { GA_MEASUREMENT_ID, syncAnalytics, trackStrategyCallClick, trackEvent } from "@/lib/analytics/gtag";
import { getChoice, isPublicPath, saveChoice, subscribe } from "@/lib/analytics/consent";

function serverChoice() { return undefined; }

export function CookieSettings() {
  const choice = useSyncExternalStore(subscribe, getChoice, serverChoice);
  if (!GA_MEASUREMENT_ID) return <p>Optional analytics are off on this site.</p>;
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <span aria-live="polite" className="w-full">Analytics {choice === "allow" ? "on" : "off"}</span>
      {(["decline", "allow"] as const).map(value => (
        <button type="button" key={value} aria-pressed={choice === value}
          className="min-h-11 rounded-full border border-current px-4 hover:underline aria-pressed:font-bold"
          onClick={() => saveChoice(value)}>
          {value === "allow" ? "Allow" : "Decline"}
        </button>
      ))}
    </div>
  );
}

export default function GoogleAnalytics() {
  const pathname = usePathname();
  const choice = useSyncExternalStore(subscribe, getChoice, serverChoice);
  const enabled = !!GA_MEASUREMENT_ID && choice === "allow" && isPublicPath(pathname);

  useEffect(() => {
    if (choice !== undefined) syncAnalytics();
  }, [pathname, choice]);

  // Conversion clicks, tracked site-wide by delegation: booking a call (primary),
  // WhatsApp / email / phone contact (secondary). GA4 → mark these as key events.
  useEffect(() => {
    if (!enabled) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const where = a.closest("header") ? "header" : a.closest("footer") ? "footer" : "page";
      if (href.includes("/contact/book-a-consultation") || href.includes("cal.com/")) trackStrategyCallClick(window.location.pathname, where);
      else if (href.includes("wa.me/")) trackEvent("whatsapp_click", { source_page: window.location.pathname, trigger_location: where });
      else if (href.startsWith("mailto:")) trackEvent("email_click", { source_page: window.location.pathname, trigger_location: where });
      else if (href.startsWith("tel:")) trackEvent("phone_click", { source_page: window.location.pathname, trigger_location: where });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [enabled]);

  if (!GA_MEASUREMENT_ID || !isPublicPath(pathname)) return null;
  if (choice === null && pathname !== "/cookies") {
    return (
      <aside aria-label="Cookie settings" className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4 text-sm text-[var(--foreground)]">
        <p className="mb-2">May we use Google Analytics cookies to measure visits and contact clicks? You can change this on the <a href="/cookies" className="underline">Cookies page</a>.</p>
        <CookieSettings />
      </aside>
    );
  }
  return enabled ? (
    <Script strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} />
  ) : null;
}
