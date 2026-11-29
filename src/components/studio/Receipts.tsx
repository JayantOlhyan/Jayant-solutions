import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { projectCount, spotlight } from "./data";
import { commitments } from "@/data/framework";

/**
 * Commitments + the newest live work. The project cards come from `spotlight` (studio/data.ts),
 * which picks the four most recently launched projects, so new work shows up here on its own.
 * Add real client quotes here only with the client's written permission.
 */
export default function Receipts() {
  return (
    <section aria-labelledby="receipts-title" className="py-24 md:py-36">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-[var(--muted)]">Our commitments</p>
            <h2 id="receipts-title" className="display-soft mt-4" style={{ fontSize: "clamp(40px, 5.6vw, 88px)", lineHeight: 0.98, fontWeight: 700 }}>
              Promises we can <span className="text-[var(--flame-ink)]">actually keep</span>
            </h2>
            <a href="/company/why-choose-us" className="draw mt-6 inline-block text-[16px] font-medium">All 12 commitments</a>
          </div>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-7">
            {commitments.filter((c) => c.home).map((c) => (
              <li key={c.name} className="border-t border-[var(--hair)] pt-4">
                <p className="text-[18px] font-medium">{c.name}</p>
                <p className="mt-1 text-[15px] leading-[1.55] text-[var(--muted)]">{c.line}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-24 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="eyebrow text-[var(--muted)]">Latest work</h3>
            <span className="display-soft mt-3 block text-[28px] font-bold leading-tight tracking-[-0.03em] md:text-[36px]">Just launched, and live right now.</span>
          </div>
          <Link href="/portfolio" className="draw self-start text-[16px] font-medium sm:self-auto">
            See all {projectCount} live projects
          </Link>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {spotlight.map((p) => (
            <li key={p.id} data-rise>
              <Link
                href={p.href}
                className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-[var(--sand)] transition-colors duration-300 hover:bg-[var(--ink)] hover:text-[var(--paper)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[var(--hair)]">
                  <Image
                    src={p.image}
                    alt={`${p.name} website`}
                    fill
                    sizes="(min-width: 1360px) 640px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] opacity-70">
                      {p.kind} · {p.industry}
                    </span>
                    <span
                      className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--flame)] text-[var(--ink)] transition-transform duration-300 group-hover:rotate-45"
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="size-5" />
                    </span>
                  </div>
                  <h4 className="display-soft text-[28px] font-bold leading-[1.05] tracking-[-0.03em] md:text-[34px]">
                    {p.name}
                    <span className="block text-[18px] font-medium tracking-normal opacity-70 md:text-[20px]">{p.what}</span>
                  </h4>
                  <p className="text-[15px] leading-relaxed opacity-80">{p.outcome}</p>
                  <span className="draw mt-auto self-start pt-2 text-[15px] font-medium">See the case study</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
