import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Reflow terms of service | JAYANT SYSTEMS",
  description: "Terms for using Reflow, the open-source, self-hosted content repurposing tool by Jayant Systems.",
  alternates: { canonical: "/reflow/terms" },
};

export default function ReflowTermsPage() {
  return (
    <div className="min-h-screen pb-20 pt-10 text-left">
      <main className="mx-auto max-w-3xl px-6 md:px-12 flex flex-col gap-10">
        <nav className="text-xs font-mono text-text-muted flex items-center gap-2 pt-8">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>&gt;</span>
          <Link href="/reflow" className="hover:text-primary transition-colors">Reflow</Link>
          <span>&gt;</span>
          <span className="text-text-base">Terms of service</span>
        </nav>

        <header className="flex flex-col gap-3">
          <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-text-base leading-[1.05]">
            Reflow terms of service
          </h1>
          <p className="text-xs font-mono text-text-muted">Last updated: 19 December 2026</p>
        </header>

        <div className="flex flex-col gap-6 text-sm md:text-base text-text-muted leading-relaxed">
          <p>
            Reflow is open-source software provided by Jayant Systems as is, without warranty of any kind. You run it
            on your own hardware and are responsible for how you use it.
          </p>
          <p>
            You may only connect accounts you own or are authorised to manage, and only publish content you have the
            right to publish. When you publish to a platform through Reflow, that platform&apos;s own terms apply,
            including the{" "}
            <a className="underline" href="https://www.youtube.com/t/terms" rel="noopener noreferrer" target="_blank">YouTube Terms of Service</a>{" "}
            for YouTube.
          </p>
          <p>
            Jayant Systems is not liable for content you publish, for actions taken by third-party platforms on your
            accounts, or for data loss on machines you operate.
          </p>
          <p>
            How Reflow handles data is described in the{" "}
            <Link className="underline" href="/reflow/privacy">Reflow privacy policy</Link>. Questions:
            jayantwebaisystems@gmail.com.
          </p>
        </div>
      </main>
    </div>
  );
}
