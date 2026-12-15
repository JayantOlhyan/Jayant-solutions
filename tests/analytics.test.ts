import test from "node:test";
import assert from "node:assert/strict";
import { isPublicPath, saveChoice } from "../src/lib/analytics/consent";

test("private routes and encoded route variants stay out of analytics", () => {
  for (const path of ["/admin", "/admin/sales", "/api/x", "/proposal/acme", "/%61dmin", "/dev", "/support/client-portal", "/support%2Fclient-portal/x", "/%zz"]) {
    assert.equal(isPublicPath(path), false, path);
  }
  for (const path of ["/", "/faq", "/services/website-development"]) assert.ok(isPublicPath(path));
});

test("analytics waits for consent, deduplicates navigation and stops on withdrawal", async t => {
  const original = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = "G-TESTONLY";
  const store = new Map<string, string>();
  const location = { pathname: "/", origin: "https://example.org", hostname: "example.org" };
  const browser = Object.assign(new EventTarget(), { location, dataLayer: [] as IArguments[] });
  const mock = {
    window: browser,
    document: { referrer: "https://example.org/proposal/private?secret=x", title: "Home", cookie: "" },
    localStorage: { getItem: store.get.bind(store), setItem: store.set.bind(store) },
  };
  for (const [key, value] of Object.entries(mock)) {
    const saved = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { configurable: true, value });
    t.after(() => {
      if (saved) Object.defineProperty(globalThis, key, saved);
      else Reflect.deleteProperty(globalThis, key);
    });
  }
  t.after(() => {
    if (original) process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = original;
    else delete process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  });
  const { syncAnalytics, trackEvent } = await import("../src/lib/analytics/gtag");
  syncAnalytics();
  assert.equal(browser.dataLayer.length, 0);
  saveChoice("allow");
  syncAnalytics();
  syncAnalytics();
  location.pathname = "/faq";
  syncAnalytics();
  const views = browser.dataLayer.filter(entry => entry[1] === "page_view");
  assert.deepEqual(views.map(entry => entry[2].page_location), ["https://example.org/", "https://example.org/faq"]);
  assert.equal(browser.dataLayer.find(entry => entry[0] === "config")?.[2].send_page_view, false);
  assert.doesNotMatch(JSON.stringify(browser.dataLayer), /private|secret/);
  const count = browser.dataLayer.length;
  location.pathname = "/proposal/client";
  syncAnalytics();
  trackEvent("email_click");
  saveChoice("decline");
  location.pathname = "/faq";
  syncAnalytics();
  trackEvent("email_click");
  assert.equal(browser.dataLayer.length, count);
  assert.equal(Reflect.get(browser, "ga-disable-G-TESTONLY"), true);
});
