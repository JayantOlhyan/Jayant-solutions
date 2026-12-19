import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Reflow — self-hosted content repurposing | JAYANT SYSTEMS",
  description:
    "Reflow is an open-source, self-hosted tool by Jayant Systems that turns long videos into clips and posts and publishes them to your own social accounts.",
  alternates: { canonical: "/reflow" },
};

export default function ReflowPage() {
  return (
    <div className="min-h-screen pb-20 pt-10 text-left">
      <main className="mx-auto max-w-3xl px-6 md:px-12 flex flex-col gap-10">
        <nav className="text-xs font-mono text-text-muted flex items-center gap-2 pt-8">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>&gt;</span>
          <span className="text-text-base">Reflow</span>
        </nav>

        <header className="flex flex-col gap-4">
          <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-text-base leading-[1.05]">
            Reflow
          </h1>
          <p className="text-base text-text-muted leading-relaxed">
            Reflow is an open-source, self-hosted content repurposing tool built by Jayant Systems. It turns
            long-form videos into clips, captions and posts, and publishes them to the social accounts you
            connect, such as YouTube.
          </p>
        </header>

        <section className="flex flex-col gap-3 text-sm md:text-base text-text-muted leading-relaxed">
          <h2 className="font-serif text-xl font-bold text-text-base">How it works</h2>
          <p>
            You run Reflow on your own computer or server. You connect your own accounts with each platform&apos;s
            official sign-in (OAuth). Reflow then uploads and schedules the content you choose. Your account
            tokens and media stay on the machine you run it on. Jayant Systems does not host your data.
          </p>
          <p>
            Reflow is currently used by its developer for personal publishing and is not offered as a hosted
            service.
          </p>
        </section>

        <section className="flex flex-col gap-3 text-sm md:text-base text-text-muted leading-relaxed">
          <h2 className="font-serif text-xl font-bold text-text-base">Links</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              Source code:{" "}
              <a className="underline hover:text-primary" href="https://github.com/JayantOlhyan/Reflow" rel="noopener noreferrer" target="_blank">
                github.com/JayantOlhyan/Reflow
              </a>
            </li>
            <li>
              <Link className="underline hover:text-primary" href="/reflow/privacy">Reflow privacy policy</Link>
            </li>
            <li>
              <Link className="underline hover:text-primary" href="/reflow/terms">Reflow terms of service</Link>
            </li>
            <li>Contact: jayantwebaisystems@gmail.com</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
