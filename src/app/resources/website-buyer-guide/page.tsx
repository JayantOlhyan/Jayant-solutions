import { LinkCards, PageHero, Section, StudioPage, SecondaryCta } from "@/components/framework/blocks";
import { pageMeta } from "@/lib/seo/page";

export const metadata = pageMeta({
  title: "How to choose a web developer in Delhi",
  description: "Compare a freelancer, studio and agency using the same brief. Work through two sample website quotes, check live projects and agree what you own at handover.",
  path: "/resources/website-buyer-guide",
});

const checks = [
  ["Brief", "Send each bidder the same task. For example, a visitor on a phone must find a service, select a Delhi branch and send an enquiry to the right team. Specify who writes the copy and whether you need Hindi and English."],
  ["Proof", "Ask for a live site with a similar task. Try it on your phone, then ask which parts the bidder built. If the work is a demo, ask what they would change for a paying client."],
  ["Delivery", "Ask for a named reviewer, dates for the first working version and a list of things you must supply. If you need meetings in Delhi NCR, confirm the location and frequency before shortlisting."],
  ["Acceptance", "Agree on a pass condition. For the branch example, submit a test enquiry to each branch, check the correct inbox and confirm that the visitor sees a receipt. Test what happens when delivery fails."],
  ["Handover", "List the domain, hosting, code, design files, analytics and paid plugins. Record the owner and renewal date for each. Ask someone on your team to publish a change and locate the latest backup before signing off."],
];

export default function BuyerGuide() {
  return (
    <StudioPage>
      <main>
        <PageHero
          crumbs={[{ name: "Home", href: "/" }, { name: "Website buyer guide" }]}
          eyebrow="A buyer’s guide by Jayant Systems"
          title={["How to choose a web developer", "in Delhi"]}
          lead="Start with one task your customers need to complete. Ask each developer to show it on a live site and quote for the same result. Compare the first year of costs and who takes responsibility after launch."
        >
          <SecondaryCta href="#checklist">Use the shortlist checklist</SecondaryCta>
        </PageHero>
        <Section kicker="Who to hire" title="Freelancer, studio or agency?" tone="sand">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              ["Freelancer", "Choose a specialist for a focused change when you can manage content and testing. Ask who covers urgent fixes during leave."],
              ["Small studio", "Choose a studio when design, development and integrations need one owner. We work this way at Jayant Systems. Ask to meet the person responsible for delivery."],
              ["Larger agency", "Consider an agency when several teams must launch in parallel or you need contracted support across time zones. Check who will actually work on your account."],
            ].map(([name, text]) => <div key={name}><h3 className="mb-3 text-xl font-medium">{name}</h3><p>{text}</p></div>)}
          </div>
        </Section>
        <Section kicker="Illustrative figures only" title="Which website quote costs less?" intro="These invented figures show how to compare proposals. They are neither market rates nor Jayant Systems prices.">
          <div className="max-w-[66ch] space-y-4">
            <p>Quote A includes a ₹40,000 build and ₹3,000 a month for hosting and support. The first year costs ₹76,000.</p>
            <p>Quote B includes a ₹55,000 build and ₹1,000 a month for the same coverage. The first year costs ₹67,000. The higher upfront bid saves ₹9,000 over twelve months.</p>
            <p>Check whether both cover the same support hours, content migration, licences and taxes. If B excludes a ₹12,000 migration included in A, its total rises to ₹79,000 and A becomes cheaper by ₹3,000.</p>
          </div>
        </Section>
        <Section id="checklist" kicker="Shortlist checklist" title="What should I ask before hiring?" tone="sand">
          <ol className="max-w-[70ch] space-y-6">
            {checks.map(([label, detail], i) => <li key={label}><h3 className="mb-2 text-xl font-medium">{i + 1}. {label}</h3><p>{detail}</p></li>)}
          </ol>
        </Section>
        <Section title="Check our work against your brief">
          <LinkCards items={[
            { href: "/portfolio", title: "Try live projects", desc: "Follow a customer journey on your phone." },
            { href: "/services/website-development", title: "Review website development", desc: "Compare scope, design and technical options." },
            { href: "/contact/request-a-quote", title: "Request a written quote", desc: "Include your customer task, deadline and existing tools." },
          ]} />
        </Section>
      </main>
    </StudioPage>
  );
}
