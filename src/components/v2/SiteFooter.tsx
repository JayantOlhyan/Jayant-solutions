"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { CONTACT_INFO } from "@/data/contact";
import FounderDoodleFooter from "./FounderDoodleFooter";

export type FooterLink = { name: string; href: string };

/*
 * Site footer — flame field, ink type (ink on flame = 6.3:1, DESIGN.md §4).
 * Bricolage for the closing line and wordmark, Geist for links, Geist Mono for labels.
 */
export function SiteFooter({ services = [], industries = [] }: { services?: FooterLink[]; industries?: FooterLink[] }) {
  const pathname = usePathname();
  // The sitemap is open only on the page where it was opened, so it closes again on navigation.
  const [openOn, setOpenOn] = React.useState<string | null>(null);
  const open = openOn !== null && openOn === pathname;

  // Exclude /proposal, /proposal/* and /admin/* (including /admin/sales)
  if (
    pathname === "/proposal" ||
    pathname?.startsWith("/proposal/") ||
    pathname?.startsWith("/admin/sales") ||
    pathname?.startsWith("/admin/")
  ) {
    return null;
  }

  // The Founder page gets the playful hand-drawn "doodle crew" footer; every other page keeps this one.
  if (pathname === "/company/founder") {
    return <FounderDoodleFooter services={services} industries={industries} />;
  }

  const isHomePage = pathname === "/";
  const currentYear = new Date().getFullYear();

  const company: FooterLink[] = [
    { name: "About", href: "/about" },
    { name: "Founder", href: "/company/founder" },
    { name: "Process", href: "/process" },
    { name: "Commitments", href: "/company/why-choose-us" },
    { name: "Work", href: isHomePage ? "#work" : "/portfolio" },
    { name: "Case studies", href: "/resources/case-studies" },
    { name: "Verified delivery", href: "/company/testimonials" },
    { name: "Tools & platforms", href: "/company/partners" },
    { name: "Website buyer guide", href: "/resources/website-buyer-guide" },
    { name: "Pricing", href: "/pricing" },
    { name: "FAQ", href: "/faq" },
    { name: "Support", href: "/support" },
    { name: "Careers", href: "/company/careers" },
  ];

  const groups = [
    { title: "Services", links: [{ name: "All services", href: "/services" }, ...services] },
    { title: "Industries", links: [{ name: "All industries", href: "/industries" }, ...industries] },
    { title: "Company", links: company },
  ];

  // The handful of pages most visitors want; everything else is one click away under "View all pages".
  const quickLinks: FooterLink[] = [
    { name: "Services", href: "/services" },
    { name: "Work", href: isHomePage ? "#work" : "/portfolio" },
    { name: "Pricing", href: "/pricing" },
    { name: "Process", href: "/process" },
    { name: "About", href: "/about" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ];

  const legalLinks: FooterLink[] = [
    { name: "Privacy", href: "/privacy" },
    { name: "Terms", href: "/terms" },
    { name: "Refunds & cancellation", href: "/refund-policy" },
    { name: "Pricing policy", href: "/pricing-policy" },
    { name: "Cookies", href: "/cookies" },
    { name: "Disclaimer", href: "/disclaimer" },
  ];

  const label = "font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#161310]/80";
  const link =
    "draw text-[16px] font-medium leading-snug text-[#161310] transition-opacity hover:opacity-100";

  return (
    <footer aria-label="Site footer" className="relative isolate overflow-hidden bg-[#F37021] text-[#161310]">
      {/* Decorative loops, drawn in ink at low opacity */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <path
          d="M-80 210C120 40 330 60 360 210s-170 260-40 330 300-170 460-110 60 300 230 330 260-260 410-210 150 190 160 300"
          stroke="#161310"
          strokeOpacity=".07"
          strokeWidth="56"
          strokeLinecap="round"
        />
        <path
          d="M1520 80c-170 40-210 190-120 260s240-30 210 120-280 160-390 90-90-260-250-240-150 230-310 230"
          stroke="#F7F1EA"
          strokeOpacity=".16"
          strokeWidth="40"
          strokeLinecap="round"
        />
      </svg>

      {/* `studio` provides the shared button / link primitives; background stays flame */}
      <div className="studio !bg-transparent [&_:focus-visible]:!outline-[#161310]">
        <div className="container-x pt-16 sm:pt-20 md:pt-28">
          {/*
           * Closing line + actions. Stacks on phones; heading left / actions right from lg up.
           * The link columns always get the full container width below, so they never squeeze.
           */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="flex flex-col gap-6 sm:gap-8 lg:col-span-7">
              <span className={`block ${label}`}>Still scrolling?</span>
              <h2
                className="display-soft text-balance text-[#161310]"
                style={{ fontSize: "clamp(34px, 1.75rem + 3.6vw, 84px)", lineHeight: 0.98, fontWeight: 700, letterSpacing: "-0.04em" }}
              >
                Seen enough.
                <br />
                Let&apos;s build yours.
              </h2>
            </div>
            <div className="flex flex-col gap-8 lg:col-span-5 lg:items-end lg:text-right">
              <div className="flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap min-[400px]:items-center lg:justify-end">
                <Link href={CONTACT_INFO.bookingPath} className="btn-ink justify-between min-[400px]:justify-start">
                  Book a 15-min call
                  <span className="dot !bg-[#F7F1EA]" aria-hidden="true">
                    <ArrowUpRight className="size-5" />
                  </span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-[#161310] px-6 font-medium transition-colors hover:bg-[#161310] hover:text-[#F7F1EA]"
                >
                  Send a brief
                </Link>
              </div>
              <dl className="grid gap-5 sm:grid-cols-2 sm:gap-8 lg:flex lg:flex-col lg:gap-5">
                <div className="min-w-0">
                  <dt className={label}>Email us</dt>
                  <dd className="mt-1.5">
                    <a href={`mailto:${CONTACT_INFO.email}`} className={`${link} break-words [overflow-wrap:anywhere]`}>
                      {CONTACT_INFO.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className={label}>WhatsApp</dt>
                  <dd className="mt-1.5">
                    <a href={CONTACT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className={`${link} whitespace-nowrap`}>
                      {CONTACT_INFO.whatsappNumber}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/*
           * Quick links + socials stay visible. The full sitemap sits behind "View all pages":
           * it is still in the HTML (crawlable), but collapsed and inert until opened.
           */}
          <div className="mt-14 flex flex-col gap-6 border-t border-[#161310]/20 pt-8 md:mt-20 xl:flex-row xl:items-center xl:justify-between">
            <nav aria-label="Footer quick links">
              <ul className="flex flex-wrap gap-x-6 gap-y-3">
                {quickLinks.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className={link}>
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <ul className="flex flex-wrap gap-2" aria-label="Elsewhere">
                {CONTACT_INFO.socials.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-[#161310]/30 px-3.5 text-[14px] font-medium transition-colors hover:border-[#161310] hover:bg-[#161310] hover:text-[#F7F1EA]"
                    >
                      {s.name}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="footer-sitemap"
            onClick={() => setOpenOn(open ? null : pathname)}
            className="mt-8 inline-flex min-h-[48px] items-center gap-3 rounded-full bg-[#161310] py-1.5 pl-5 pr-1.5 text-[15px] font-medium text-[#F7F1EA] transition-transform hover:-translate-y-0.5"
          >
            {open ? "Hide all pages" : "View all pages"}
            <span className="grid size-9 place-items-center rounded-full bg-[#F7F1EA] text-[#161310]" aria-hidden="true">
              <ChevronDown className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
            </span>
          </button>

          {/*
           * Full sitemap.
           *  phone  (<640):   Services | Industries, then Company as a 2-col list
           *  tablet (640+) and up: three columns
           */}
          <div
            id="footer-sitemap"
            inert={!open}
            className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none ${
              open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <nav aria-label="Footer sitemap" className="grid grid-cols-2 gap-x-6 gap-y-10 pt-10 sm:grid-cols-3 sm:gap-x-8">
                {groups.map((g) => {
                  const isCompany = g.title === "Company";
                  return (
                    <div key={g.title} className={`flex min-w-0 flex-col gap-4 ${isCompany ? "col-span-2 sm:col-span-1" : ""}`}>
                      <span className={`block ${label}`}>{g.title}</span>
                      <ul className={`grid gap-y-2.5 ${isCompany ? "grid-cols-2 gap-x-6" : ""}`}>
                        {g.links.map((item) => (
                          <li key={item.href}>
                            <Link href={item.href} className={`${link} text-[15px]`}>
                              {item.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </nav>
            </div>
          </div>
          {/* Studio facts */}
          <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[#161310]/20 pt-8 text-[15px] sm:grid-cols-3 md:mt-16">
            <p className="col-span-2 sm:col-span-1">
              Founder-led studio.
              <br />
              Build · Automate · Create · Grow.
            </p>
            <p>
              {CONTACT_INFO.location.split(" · ")[0]},
              <br />
              {CONTACT_INFO.location.split(" · ")[1] ?? "India"}
            </p>
            <p className="text-right">
              Mon – Sat
              <br />
              9:00 – 20:00 IST
            </p>
          </div>

          {/* Legal + copyright */}
          <div className="mt-8 flex flex-col gap-4 text-[13px] lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="draw">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="shrink-0">&copy; {currentYear} Jayant Systems. All rights reserved.</p>
          </div>
        </div>

        {/* Edge-to-edge wordmark (decorative; the name is in the header and copyright).
            Fills the width up to ~2000px viewports, then caps so ultrawide screens don't get a 300px-tall wordmark. */}
        <div aria-hidden="true" className="overflow-hidden px-2 pt-8 md:px-4 md:pt-10">
          <p
            data-wordmark
            className="display select-none whitespace-nowrap text-center uppercase leading-[.78] text-[#F7F1EA]"
            style={{ fontSize: "min(11.6vw, 232px)", marginBottom: "-0.12em" }}
          >
            Jayant Systems
          </p>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
