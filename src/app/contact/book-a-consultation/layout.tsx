import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Strategy & Tech Consultation | JAYANT SYSTEMS",
  description: "Schedule a 1-on-1 strategy call with lead engineer Jayant Olhyan to map technical requirements, project timelines, and custom software architecture.",
  alternates: {
    canonical: "/contact/book-a-consultation",
  },
  openGraph: { images: [{ url: "/opengraph-image?v=2", width: 1200, height: 630, alt: "Jayant Systems — You run the business. We handle the digital. Websites, software and AI automation." }], 
    title: "Book a Strategy & Tech Consultation | JAYANT SYSTEMS",
    description: "Schedule a 1-on-1 strategy call with lead engineer Jayant Olhyan to map technical requirements, project timelines, and custom software architecture.",
    url: "https://jayant-systems.online/contact/book-a-consultation",
    siteName: "JAYANT SYSTEMS",
    locale: "en_IN",
    type: "website",
  },
  twitter: { images: ["/twitter-image?v=2"], 
    card: "summary_large_image",
    title: "Book a Strategy & Tech Consultation | JAYANT SYSTEMS",
    description: "Schedule a 1-on-1 strategy call with lead engineer Jayant Olhyan to map technical requirements, project timelines, and custom software architecture.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
