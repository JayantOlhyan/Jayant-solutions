import { caseStudies, agencyServices, faqItems } from "@/data/content";
import { CONTACT_INFO } from "@/data/contact";

export { CONTACT_INFO, agencyServices, faqItems };

/** Homepage work list: only live, verifiable projects with a real product loop in /public/media. */
const featured: { id: string; kind: string; line: string; media: string }[] = [
  { id: "teachersathi", kind: "Own startup", line: "AI lesson plans, slides and worksheets from any NCERT chapter.", media: "teachersathi" },
  { id: "healthkinator", kind: "Own product · Conference talk", line: "AI symptom checker in English and Hindi.", media: "healthkinator" },
  { id: "feminyacademy", kind: "Client project", line: "A beauty educator's online course academy.", media: "feminyacademy" },
  { id: "himaniclinic", kind: "Client project", line: "Clinic website for a Gurugram gynaecologist.", media: "himaniclinic" },
  { id: "jatbhawan", kind: "Client project", line: "Donations and hall booking for a community hall.", media: "jatbhawan" },
  { id: "threattrace", kind: "Own product · AI security", line: "AI forensics for suspicious email.", media: "threattrace" },
  { id: "farmiq", kind: "Own product · AgriTech", line: "Crop and weather guidance for farmers in 11 languages.", media: "farmiq" },
  { id: "sentinelai", kind: "Own product · AI security", line: "Real-time scam detection for SMS, email and links.", media: "sentinelai" },
  { id: "khelclan", kind: "Own project", line: "Home of an offline sports community in Delhi NCR.", media: "khelclan" },
  { id: "civicsetu", kind: "Own product · Civic tech", line: "Grievance platform for citizens, authorities and NGOs.", media: "civicsetu" },
  { id: "gatesathi", kind: "Own product", line: "Free digital visitor register for government schools.", media: "gatesathi" },
];

export const work = featured
  .map((f) => {
    const cs = caseStudies.find((c) => c.id === f.id);
    if (!cs) return null;
    return { ...f, name: cs.title.split(" — ")[0], industry: cs.industry, href: `/work/${f.id}` };
  })
  .filter((x): x is NonNullable<typeof x> => x !== null);

export const projectCount = caseStudies.filter((c) => c.liveWebsite).length;

/**
 * Homepage "Latest work" cards: the four newest live projects, picked automatically.
 * A project qualifies once it has `liveWebsite` and `addedOn` in data/content.ts; newest first,
 * client work ahead of own products on the same day, then file order.
 */
const isClient = (client: string) => client.toLowerCase().includes("client");

export const spotlight = caseStudies
  .map((c, i) => ({ c, i }))
  .filter(({ c }) => c.liveWebsite && c.addedOn)
  .sort(
    (a, b) =>
      b.c.addedOn!.localeCompare(a.c.addedOn!) ||
      Number(isClient(b.c.client)) - Number(isClient(a.c.client)) ||
      a.i - b.i,
  )
  .slice(0, 4)
  .map(({ c }) => {
    const [name, what = c.industry] = c.title.split(" — ");
    return {
      id: c.id,
      name,
      what,
      kind: isClient(c.client) ? "Client project" : "Own product",
      industry: c.industry,
      outcome: c.afterState,
      image: c.image,
      href: `/work/${c.id}`,
      live: c.liveWebsite!,
    };
  });
