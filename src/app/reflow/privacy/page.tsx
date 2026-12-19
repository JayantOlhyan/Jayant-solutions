import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Reflow privacy policy | JAYANT SYSTEMS",
  description:
    "How Reflow, the self-hosted content repurposing tool by Jayant Systems, accesses, uses, stores and deletes data, including Google and YouTube data.",
  alternates: { canonical: "/reflow/privacy" },
};

const UPDATED = "19 December 2026";

export default function ReflowPrivacyPage() {
  return (
    <div className="min-h-screen pb-20 pt-10 text-left">
      <main className="mx-auto max-w-3xl px-6 md:px-12 flex flex-col gap-10">
        <nav className="text-xs font-mono text-text-muted flex items-center gap-2 pt-8">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>&gt;</span>
          <Link href="/reflow" className="hover:text-primary transition-colors">Reflow</Link>
          <span>&gt;</span>
          <span className="text-text-base">Privacy policy</span>
        </nav>

        <header className="flex flex-col gap-3">
          <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-text-base leading-[1.05]">
            Reflow privacy policy
          </h1>
          <p className="text-xs font-mono text-text-muted">Last updated: {UPDATED}</p>
          <p className="text-base text-text-muted leading-relaxed">
            This policy covers Reflow, an open-source, self-hosted content repurposing tool built by Jayant
            Systems. It explains what data Reflow accesses, how it is used and stored, and how to remove it. The
            general Jayant Systems website policy is at <Link className="underline" href="/privacy">/privacy</Link>.
          </p>
        </header>

        <div className="flex flex-col gap-8 text-sm md:text-base text-text-muted leading-relaxed">
          <section className="flex flex-col gap-2">
            <h2 className="font-serif text-xl font-bold text-text-base">1. Who runs Reflow</h2>
            <p>
              Reflow runs on hardware controlled by the person who installs it (the operator). The data described
              below is stored on that machine. Jayant Systems does not operate a hosted Reflow service and does not
              receive your account data, tokens or media.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-serif text-xl font-bold text-text-base">2. Google and YouTube data</h2>
            <p>When you connect a YouTube channel, Reflow asks Google for these permissions:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><span className="font-mono text-xs">youtube.upload</span>: to upload videos you choose to your channel.</li>
              <li><span className="font-mono text-xs">youtube.readonly</span>: to read your channel name and ID and the status of uploads.</li>
              <li><span className="font-mono text-xs">userinfo.profile</span>: to show which Google account is connected.</li>
            </ul>
            <p>
              Reflow uses this data only to publish and track the content you ask it to publish. It does not sell,
              rent or share Google user data, does not use it for advertising, and does not use it to train AI
              models. Reflow&apos;s use of information received from Google APIs adheres to the{" "}
              <a className="underline" href="https://developers.google.com/terms/api-services-user-data-policy" rel="noopener noreferrer" target="_blank">
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
            <p>
              Reflow uses YouTube API Services. By connecting YouTube you also agree to the{" "}
              <a className="underline" href="https://www.youtube.com/t/terms" rel="noopener noreferrer" target="_blank">YouTube Terms of Service</a>
              , and Google&apos;s handling of your data is described in the{" "}
              <a className="underline" href="https://policies.google.com/privacy" rel="noopener noreferrer" target="_blank">Google Privacy Policy</a>.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-serif text-xl font-bold text-text-base">3. Other data Reflow stores</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>OAuth access and refresh tokens for the accounts you connect, encrypted at rest in the operator&apos;s database.</li>
              <li>Media you upload and the clips, captions and schedules you create.</li>
              <li>Publishing history, such as post IDs and statuses returned by each platform.</li>
            </ul>
            <p>
              If the operator adds their own API key for an AI provider (for example Google Gemini, OpenAI or
              Anthropic), the text or media you choose to process with AI features is sent to that provider under its
              own terms. No AI provider is used unless the operator configures one.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-serif text-xl font-bold text-text-base">4. Retention and deletion</h2>
            <p>
              Data stays on the operator&apos;s machine until it is deleted. Disconnecting an account in Reflow deletes
              its stored tokens. You can also revoke Reflow&apos;s access to your Google account at any time at{" "}
              <a className="underline" href="https://myaccount.google.com/permissions" rel="noopener noreferrer" target="_blank">
                myaccount.google.com/permissions
              </a>
              . Removing the Reflow installation and its database volume deletes everything it stored.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-serif text-xl font-bold text-text-base">5. Security</h2>
            <p>
              Tokens are encrypted with a secret held only by the operator. The operator is responsible for
              securing the machine Reflow runs on.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-serif text-xl font-bold text-text-base">6. Changes and contact</h2>
            <p>
              Changes to this policy will be posted on this page with a new date. Questions:
              jayantwebaisystems@gmail.com.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
