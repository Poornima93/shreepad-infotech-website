import type { Metadata } from "next";
import TopicPage from "@/components/TopicPage";
import { insights } from "@/lib/enterprise";
import { services } from "@/lib/services";

export const metadata: Metadata = { title: "Insights | Shreepad Infotech", description: "Practical perspectives on enterprise AI, cloud modernization, and cybersecurity." };

export default function InsightsPage() {
  const illustrationSlugs = ["ai-data", "cloud-infrastructure", "cybersecurity"];
  return <TopicPage eyebrow="PERSPECTIVES & THOUGHT LEADERSHIP" title="Insights shaping" accent="digital leadership." intro="Practical considerations for technology leaders planning AI adoption, modernization, and security improvements. Each perspective offers concrete starting points for discussion." heroImage="/images/sections/insights.svg" heroImageAlt="Editorial insight cards orbiting a data intelligence core" cards={insights.map((article, index) => { const service = services.find((item) => item.slug === illustrationSlugs[index]) ?? services[0]; return { eyebrow: `${article.tag} · ${article.readTime}`, title: article.title, summary: article.excerpt, points: article.takeaways, image: service.image, imageAlt: `${article.tag} insight illustration` }; })} cta="Discuss an initiative" />;
}
