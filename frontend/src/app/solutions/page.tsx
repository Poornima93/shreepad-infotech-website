import type { Metadata } from "next";
import TopicPage from "@/components/TopicPage";
import { solutionBlueprints } from "@/lib/enterprise";
import { services } from "@/lib/services";

export const metadata: Metadata = { title: "Solutions | Shreepad Infotech", description: "Explore illustrative enterprise solution architectures from Shreepad Infotech." };

export default function SolutionsPage() {
  const illustrationSlugs = ["cybersecurity", "ai-data", "cloud-infrastructure"];
  return <TopicPage eyebrow="SOLUTION BLUEPRINTS" title="Architectures built for" accent="real-world scale." intro="These illustrative blueprints show how we bring applications, data, security, and operations together around meaningful enterprise needs. Each engagement is shaped to its context." heroImage="/images/sections/solutions.svg" heroImageAlt="A secure enterprise solution blueprint linking applications, API services, data, and cloud infrastructure" cards={solutionBlueprints.map((solution, index) => { const service = services.find((item) => item.slug === illustrationSlugs[index]) ?? services[0]; return { eyebrow: `${solution.badge} · ${solution.sector.toUpperCase()}`, title: solution.title, summary: solution.summary, points: [...solution.architecture.map((part) => `Architecture component: ${part}`), solution.outcomeLabel], image: service.image, imageAlt: `${solution.sector} solution architecture illustration` }; })} cta="Scope a custom architecture" />;
}
