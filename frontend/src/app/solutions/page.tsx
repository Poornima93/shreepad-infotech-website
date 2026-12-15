import type { Metadata } from "next";
import TopicPage from "@/components/TopicPage";
import { solutionBlueprints } from "@/lib/enterprise";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Explore illustrative enterprise solution architectures from Shreepad Infotech.",
  alternates: { canonical: "/solutions" },
  openGraph: { title: "Solution Architectures | Shreepad Infotech", description: "Explore illustrative enterprise solution architectures from Shreepad Infotech.", url: "https://shreepad-infotech-website.vercel.app/solutions" },
};

const solutionPhotos = [
  { src: "/images/stock/digital-banking.jpg", alt: "Customer using a mobile banking app on a smartphone" },
  { src: "/images/stock/telehealth-consultation.jpg", alt: "Doctor consulting a patient through a video call" },
  { src: "/images/stock/supply-chain-loading.jpg", alt: "Worker handling packages at a logistics loading dock" },
];

export default function SolutionsPage() {
  return <TopicPage eyebrow="SOLUTION BLUEPRINTS" title="Architectures built for" accent="real-world scale." intro="These illustrative blueprints show how we bring applications, data, security, and operations together around meaningful enterprise needs. Each engagement is shaped to its context." heroImage="/images/sections/solutions.svg" heroImageAlt="Illustration representing enterprise solution blueprints" cards={solutionBlueprints.map((solution, index) => { const photo = solutionPhotos[index]; return { eyebrow: `${solution.badge} · ${solution.sector.toUpperCase()}`, title: solution.title, summary: solution.summary, points: [...solution.architecture.map((part) => `Architecture component: ${part}`), solution.outcomeLabel], image: photo.src, imageAlt: photo.alt }; })} cta="Scope a custom architecture" />;
}
