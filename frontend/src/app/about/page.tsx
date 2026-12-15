import type { Metadata } from "next";
import TopicPage from "@/components/TopicPage";
import { methodologyPillars } from "@/lib/enterprise";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Shreepad Infotech's engineering partnership and delivery approach.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Shreepad Infotech", description: "Learn about Shreepad Infotech's engineering partnership and delivery approach.", url: "https://shreepad-infotech-website.vercel.app/about" },
};

const principlePhotos = [
  { src: "/images/stock/discovery-workshop.jpg", alt: "Colleagues collaborating around a whiteboard" },
  { src: "/images/stock/engineering-pods.jpg", alt: "Engineers collaborating around a laptop" },
  { src: "/images/stock/security-quality-review.jpg", alt: "Colleagues reviewing a project together on a laptop" },
  { src: "/images/stock/partnership-colleagues.jpg", alt: "Colleagues discussing a project outside an office" },
];

export default function AboutPage() {
  const cards = [
    { eyebrow: "WHO WE ARE", title: "A technology partner for ambitious teams", summary: "Shreepad Infotech is a technology consulting and engineering partner helping businesses modernize with confidence. We bring strategic thinking, full-stack craftsmanship, and enterprise security discipline from discovery through operations.", points: ["Based in Lucknow, India, with a global delivery outlook", "Senior engineering and architecture involvement", "Accountability across the full delivery lifecycle"], image: "/images/stock/about-team.jpg", imageAlt: "Business team collaborating on a project" },
    ...methodologyPillars.map((pillar, index) => { const photo = principlePhotos[index]; return { eyebrow: `DELIVERY PRINCIPLE ${pillar.number}`, title: pillar.title, summary: pillar.description, points: ["Clear ownership and transparent communication", "Work tied to agreed business outcomes"], image: photo.src, imageAlt: photo.alt }; }),
    { eyebrow: "OUR VALUES", title: "Trust, craft, and pragmatic innovation", summary: "We choose technology to address real needs and build systems that teams can understand, operate, and improve.", points: ["Partner-first accountability", "Pragmatic AI and cloud choices grounded in operational value", "Clean documentation and maintainable engineering"], image: "/images/stock/company-values-team.jpg", imageAlt: "Diverse colleagues collaborating in a modern office" },
  ];
  return <TopicPage eyebrow="ABOUT SHREEPAD INFOTECH" title="Technology that empowers" accent="ambition." intro="We help organizations turn complex priorities into clear roadmaps and resilient digital platforms. Our teams connect advisory, engineering, security, and ongoing operations so change can last." heroImage="/images/sections/about.svg" heroImageAlt="Illustration representing Shreepad Infotech" cards={cards} cta="Connect with our team" />;
}
