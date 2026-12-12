import type { Metadata } from "next";
import TopicPage from "@/components/TopicPage";
import { methodologyPillars } from "@/lib/enterprise";
import { services } from "@/lib/services";

export const metadata: Metadata = { title: "About | Shreepad Infotech", description: "Learn about Shreepad Infotech's engineering partnership and delivery approach." };

export default function AboutPage() {
  const cards = [
    { eyebrow: "WHO WE ARE", title: "A technology partner for ambitious teams", summary: "Shreepad Infotech is a technology consulting and engineering partner helping businesses modernize with confidence. We bring strategic thinking, full-stack craftsmanship, and enterprise security discipline from discovery through operations.", points: ["Based in Lucknow, India, with a global delivery outlook", "Senior engineering and architecture involvement", "Accountability across the full delivery lifecycle"], image: "/images/enterprise-consulting.svg", imageAlt: "Enterprise consulting and technology partnership" },
    ...methodologyPillars.map((pillar, index) => { const image = ["/images/enterprise-consulting.svg", "/images/ai-data.svg", "/images/cybersecurity.svg", "/images/managed-operations.svg"][index]; return { eyebrow: `DELIVERY PRINCIPLE ${pillar.number}`, title: pillar.title, summary: pillar.description, points: ["Clear ownership and transparent communication", "Work tied to agreed business outcomes"], image, imageAlt: `${pillar.title} delivery illustration` }; }),
    { eyebrow: "OUR VALUES", title: "Trust, craft, and pragmatic innovation", summary: "We choose technology to address real needs and build systems that teams can understand, operate, and improve.", points: ["Partner-first accountability", "Pragmatic AI and cloud choices grounded in operational value", "Clean documentation and maintainable engineering"], image: "/images/digital-engineering.svg", imageAlt: "Crafted digital engineering illustration" },
  ];
  return <TopicPage eyebrow="ABOUT SHREEPAD INFOTECH" title="Technology that empowers" accent="ambition." intro="We help organizations turn complex priorities into clear roadmaps and resilient digital platforms. Our teams connect advisory, engineering, security, and ongoing operations so change can last." heroImage="/images/sections/about.svg" heroImageAlt="A collaborative technology team aligning strategy, engineering, and business outcomes" cards={cards} cta="Connect with our team" />;
}
