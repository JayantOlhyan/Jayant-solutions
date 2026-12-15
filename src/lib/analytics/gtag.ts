/**
 * Safe GA4 & Conversion Measurement Utility
 * JAYANT SYSTEMS — Privacy-Preserving Event Tracking
 */

import { getChoice, isPublicPath } from "./consent";

const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
export const GA_MEASUREMENT_ID = id && /^G-[A-Z0-9]+$/.test(id) ? id : undefined;

function permitted() {
  return typeof window !== "undefined" && !!GA_MEASUREMENT_ID &&
    getChoice() === "allow" && isPublicPath(window.location.pathname);
}

declare global {
  interface Window {
    gtag?: (
      command: "config" | "event" | "js" | "set" | "consent",
      targetId: string | Date,
      config?: Record<string, unknown>
    ) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Safely tracks a page view in GA4
 */
export function trackPageView(url: string, title?: string) {
  if (!permitted() || !window.gtag) return;

  // Sanitize URL to strip sensitive search query tokens
  const cleanUrl = url.split(/[?#]/)[0];
  if (!isPublicPath(cleanUrl) || cleanUrl !== window.location.pathname) return;

  window.gtag("event", "page_view", {
    page_location: window.location.origin + cleanUrl,
    page_title: title || document.title,
    send_to: GA_MEASUREMENT_ID,
  });
}

/**
 * Sanitizes event parameters to ensure zero PII or credentials are leaked
 */
function sanitizeParams(params?: Record<string, unknown>): Record<string, unknown> {
  if (!params) return {};
  const forbiddenKeys = [
    "token",
    "secret",
    "password",
    "email",
    "phone",
    "proposal_id",
    "payment_id",
    "signature",
    "card",
    "mfa",
    "auth",
  ];

  const clean: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(params)) {
    if (forbiddenKeys.some((f) => key.toLowerCase().includes(f))) {
      continue; // Skip sensitive parameters
    }
    // Allow only safe primitive types
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      clean[key] = value;
    }
  }
  return clean;
}

/**
 * Generic sanitized event dispatcher
 */
export function trackEvent(eventName: string, eventParams?: Record<string, unknown>) {
  if (!permitted() || !window.gtag) return;

  const sanitized = sanitizeParams(eventParams);
  window.gtag("event", eventName, {
    ...sanitized,
    page_location: window.location.origin + window.location.pathname,
    send_to: GA_MEASUREMENT_ID,
  });
}

// ----------------------------------------------------
// Specific Business Conversion Event Helpers
// ----------------------------------------------------

/**
 * Primary Conversion: User clicks or schedules a strategy consultation call
 */
export function trackStrategyCallClick(sourcePage: string, triggerLocation: string) {
  trackEvent("strategy_call_click", {
    source_page: sourcePage,
    trigger_location: triggerLocation,
    conversion_type: "primary",
  });
}

/**
 * Secondary Conversion: Contact form submission
 */
export function trackContactFormSubmit(subject: string) {
  trackEvent("contact_form_submit", {
    inquiry_subject: subject,
    conversion_type: "secondary",
  });
}

/**
 * Commercial Funnel: Package / Pricing Tier selection
 */
export function trackPricingPlanSelect(planName: string, billingCycle: string) {
  trackEvent("pricing_plan_select", {
    plan_name: planName,
    billing_cycle: billingCycle,
  });
}

/**
 * AI Engine Traffic Identification Helper
 */
export function detectAndTrackAIRef() {
  if (!permitted() || !document.referrer) return;

  try {
    const refUrl = new URL(document.referrer);
    const host = refUrl.hostname.toLowerCase();

    let aiSource = "";
    if (host.includes("chatgpt.com") || host.includes("openai.com")) aiSource = "ChatGPT";
    else if (host.includes("perplexity.ai")) aiSource = "Perplexity";
    else if (host.includes("gemini.google.com")) aiSource = "Gemini";
    else if (host.includes("claude.ai") || host.includes("anthropic.com")) aiSource = "Claude";
    else if (host.includes("copilot.microsoft.com")) aiSource = "Copilot";

    if (aiSource) {
      trackEvent("ai_referral_session", {
        ai_engine: aiSource,
        landing_page: window.location.pathname,
      });
    }
  } catch {
    // Ignore invalid referrer URLs
  }
}

let previousPath: string | undefined;
let initialized = false;

// One manual page view per navigation. In the GA4 web stream, also disable
// Enhanced Measurement > Page views > Page changes based on browser history.
export function syncAnalytics() {
  if (!GA_MEASUREMENT_ID) return;
  const enabled = permitted();
  Reflect.set(window, `ga-disable-${GA_MEASUREMENT_ID}`, !enabled);
  if (!enabled) {
    previousPath = undefined;
    if (getChoice() === "decline") {
      for (const name of ["_ga", "_ga_" + GA_MEASUREMENT_ID.slice(2)]) {
        document.cookie = name + "=; Max-Age=0; Path=/";
        document.cookie = name + "=; Max-Age=0; Path=/; Domain=" + window.location.hostname;
      }
    }
    return;
  }

  const path = window.location.pathname;
  if (path === previousPath) return;
  if (!initialized) {
    window.dataLayer ??= [];
    window.gtag = function () {
      // The Google tag expects the arguments object in the data layer.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    window.gtag("js", new Date());
    let referrer = "";
    try {
      referrer = new URL(document.referrer).origin;
    } catch {
      // A direct visit has no referring origin.
    }
    window.gtag("config", GA_MEASUREMENT_ID, {
      send_page_view: false,
      page_referrer: referrer,
      page_location: window.location.origin + path,
      cookie_domain: window.location.hostname,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    initialized = true;
    detectAndTrackAIRef();
  }
  trackPageView(path);
  previousPath = path;
}
