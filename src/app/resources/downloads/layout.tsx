import { pageMeta } from "@/lib/seo/page";

export const metadata = pageMeta({
  title: "Company profile and project portfolio PDFs",
  description: "Download the Jayant Systems company profile, three client project summaries and founder Jayant Olhyan’s résumé for your project shortlist.",
  path: "/resources/downloads",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
