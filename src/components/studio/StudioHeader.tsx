"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLenis } from "@/components/v2/motion/SmoothScroll";
import { CONTACT_INFO } from "./data";

/**
 * Homepage header + full-screen "Let's talk" overlay.
 * Any element with [data-open-contact] on the page opens the overlay.
 */
export default function StudioHeader() {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { start, stop } = useLenis();

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < 120) setHidden(false);
        else if (Math.abs(y - lastY.current) > 8) setHidden(y > lastY.current);
        lastY.current = y;
        raf = 0;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The browser owns the open state, including taps before hydration.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Older browsers support dialog.showModal() but not invoker commands.
    const fallback = (event: MouseEvent) => {
      const trigger = event.target instanceof Element && event.target.closest("[data-open-contact]");
      if (trigger && !("commandForElement" in trigger) && !dialog.open) dialog.showModal();
    };
    document.addEventListener("click", fallback);

    // Keep desktop smooth scrolling in sync even if the dialog opened early.
    const sync = () => dialog.open ? stop() : start();
    const observer = new MutationObserver(sync);
    observer.observe(dialog, { attributes: true, attributeFilter: ["open"] });
    if (dialog.open) stop();
    return () => {
      observer.disconnect();
      document.removeEventListener("click", fallback);
      if (dialog.open) start();
    };
  }, [start, stop]);

  return (
    <>
      <header
        className="studio-header fixed inset-x-0 top-0 z-50"
        data-hidden={hidden ? "true" : "false"}
      >
        <div className="mx-auto grid h-[72px] max-w-[1360px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 md:px-10">
          <nav aria-label="Primary" className="hidden items-center gap-2 lg:flex">
            <Link href="/services" className="pill">Services</Link>
            <Link href="/industries" className="pill">Industries</Link>
            <a href="#work" className="pill">Work</a>
            <Link href="/about" className="pill">About</Link>
          </nav>
          <Link
            href="/"
            aria-label="Jayant Systems — home"
            className="display col-start-1 justify-self-start whitespace-nowrap text-[19px] leading-none tracking-[-0.03em] text-[var(--flame-ink)] md:text-[24px] lg:col-start-2 lg:justify-self-center lg:text-[22px] xl:text-[26px]"
          >
            JAYANT SYSTEMS
          </Link>
          <div className="col-start-3 flex items-center justify-end gap-5">
            <span className="hidden text-right text-[13px] leading-tight text-[var(--muted)] xl:block">
              Mon – Sat
              <br />
              9:00 – 20:00 IST
            </span>
            <button type="button" data-open-contact {...{ commandfor: "studio-contact", command: "show-modal" }} className="btn-ink whitespace-nowrap !min-h-11 !text-[15px] !py-1 !pl-4 !pr-1" aria-haspopup="dialog">
              <span className="lg:hidden">Menu<span className="sr-only"> and contact</span></span>
              <span className="hidden lg:inline">Let&apos;s talk</span>
              <span className="dot !h-9 !w-9" aria-hidden="true"><Menu className="size-4 lg:hidden" /><ArrowUpRight className="hidden size-4 lg:block" /></span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        id="studio-contact"
        ref={dialogRef}
        suppressHydrationWarning
        aria-modal="true"
        aria-labelledby="contact-overlay-title"
        data-lenis-prevent
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain border-0 p-0 bg-[var(--ink)] text-[var(--paper)] [animation:overlay-in_.6s_cubic-bezier(.16,1,.3,1)]"
      >
        <style>{`@keyframes overlay-in{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0 0 0 0)}}@media (prefers-reduced-motion: reduce){#studio-contact{animation:none!important}}`}</style>
        <div className="mx-auto flex min-h-full max-w-[1360px] flex-col px-4 pb-10 md:px-10">
          <div className="flex h-[72px] items-center justify-between">
            <span className="display text-[22px] tracking-[-0.03em] text-[var(--flame)] md:text-[26px]">JAYANT SYSTEMS</span>
            <form method="dialog">
              <button type="submit" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-4 text-[15px] hover:bg-white hover:text-[var(--ink)]">
                Close <X className="size-4" aria-hidden="true" />
              </button>
            </form>
          </div>
          <nav aria-label="Site" className="flex flex-wrap gap-2 pt-4">
            {[
              ["Services", "/services"],
              ["Industries", "/industries"],
              ["Work", "/portfolio"],
              ["About", "/about"],
              ["Process", "/process"],
              ["Pricing", "/pricing"],
              ["Website buyer guide", "/resources/website-buyer-guide"],
            ].map(([label, href]) => (
              <a key={href} href={href} onClick={() => dialogRef.current?.close()} className="inline-flex min-h-11 items-center rounded-full bg-white/10 px-4 text-[15px] hover:bg-[var(--flame)] hover:text-[var(--ink)]">
                {label}
              </a>
            ))}
          </nav>
          <div className="grid flex-1 items-end gap-12 py-10 lg:grid-cols-12">
            <h2 id="contact-overlay-title" className="display uppercase lg:col-span-7" style={{ fontSize: "clamp(56px, 9vw, 150px)" }}>
              Got a<br />project<br /><span className="text-[var(--flame)]">in mind?</span>
            </h2>
            <div className="flex flex-col gap-8 lg:col-span-5">
              <p className="text-lg text-white/70">Or just say hello. We reply within one working day.</p>
              <div className="flex flex-col gap-3">
                <a href={CONTACT_INFO.bookingPath} className="btn-ink !bg-[var(--paper)] !text-[var(--ink)] w-full justify-between">
                  Book a 15-min call
                  <span className="dot" aria-hidden="true"><ArrowUpRight className="size-5" /></span>
                </a>
                <a href={CONTACT_INFO.inquiryPath} className="inline-flex min-h-[52px] items-center justify-between rounded-full border border-white/25 px-6 text-[16px] font-medium hover:bg-white hover:text-[var(--ink)]">
                  Send a project brief <ArrowUpRight className="size-5" aria-hidden="true" />
                </a>
              </div>
              <dl className="grid grid-cols-1 gap-5 border-t border-white/15 pt-6 sm:grid-cols-2">
                <div>
                  <dt className="eyebrow text-white/50">Email</dt>
                  <dd className="mt-1"><a className="draw text-[17px]" href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a></dd>
                </div>
                <div>
                  <dt className="eyebrow text-white/50">WhatsApp</dt>
                  <dd className="mt-1"><a className="draw text-[17px]" href={CONTACT_INFO.whatsappUrl}>{CONTACT_INFO.whatsappNumber}</a></dd>
                </div>
                <div>
                  <dt className="eyebrow text-white/50">Hours</dt>
                  <dd className="mt-1 text-[17px]">{CONTACT_INFO.hours}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-white/50">Elsewhere</dt>
                  <dd className="mt-1 flex flex-wrap gap-x-4 text-[17px]">
                    {CONTACT_INFO.socials.slice(0, 3).map((s) => (
                      <a key={s.name} className="draw" href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </dialog>
      {/* On initial HTML loads, bridge older browsers until React mounts.
          This listener stays scoped to this header and is removed with it. */}
      <script dangerouslySetInnerHTML={{ __html: `
        if (!("commandForElement" in HTMLButtonElement.prototype)) {
          const menu = document.getElementById("studio-contact");
          const trigger = menu.previousElementSibling.querySelector("[data-open-contact]");
          trigger.addEventListener("click", () => {
            if (!menu.open) menu.showModal();
          });
        }
      ` }} />
    </>
  );
}
