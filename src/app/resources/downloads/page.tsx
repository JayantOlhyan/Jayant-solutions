import { PageHero, Section, StudioPage, SecondaryCta } from "@/components/framework/blocks";

const documents = [
  ["Company profile", "Our services, delivery process, handover and support.", "/jayant_systems_company_profile.pdf"],
  ["Project portfolio", "Three client projects covering retail, education and community services.", "/jayant_systems_portfolio.pdf"],
  ["Jayant Olhyan’s résumé", "The founder’s projects, education and technical background.", "/resume.pdf"],
];

export default function DownloadsPage() {
  return (
    <StudioPage>
      <main>
        <PageHero
          crumbs={[{ name: "Home", href: "/" }, { name: "Downloads" }]}
          eyebrow="Downloads"
          title={["Company profile", "and portfolio"]}
          lead="Share these one-page PDFs with your team when comparing studios."
        />
        <Section tone="sand" title="Download a PDF">
          <ul>
            {documents.map(([title, detail, href]) => (
              <li key={href} className="border-t border-[var(--hair)] py-6">
                <a className="inline-block py-2 text-xl font-medium underline underline-offset-4" href={href} download>{title} (PDF)</a>
                <p>{detail}</p>
              </li>
            ))}
          </ul>
        </Section>
        <Section title="Need a tailored presentation?">
          <SecondaryCta href="/contact">Request a custom deck</SecondaryCta>
        </Section>
      </main>
    </StudioPage>
  );
}
