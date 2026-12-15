import type { Metadata } from "next";
import TopicPage from "@/components/TopicPage";
import { insights } from "@/lib/enterprise";

export const metadata: Metadata = {
  title: "Insights",
  description: "Practical perspectives on enterprise AI, cloud modernization, and cybersecurity.",
  alternates: { canonical: "/insights" },
  openGraph: { title: "Technology Insights | Shreepad Infotech", description: "Practical perspectives on enterprise AI, cloud modernization, and cybersecurity.", url: "https://shreepad-infotech-website.vercel.app/insights" },
};

const insightPhotos = [
  { src: "/images/stock/ai-analytics-insight.jpg", alt: "Analyst reviewing business data on a tablet" },
  { src: "/images/stock/cloud-rack-insight.jpg", alt: "Server racks representing cloud infrastructure" },
  { src: "/images/stock/security-monitoring-insight.jpg", alt: "Technician reviewing monitoring dashboards at a workstation" },
];

export default function InsightsPage() {
  return <TopicPage eyebrow="PERSPECTIVES & THOUGHT LEADERSHIP" title="Insights shaping" accent="digital leadership." intro="Practical considerations for technology leaders planning AI adoption, modernization, and security improvements. Each perspective offers concrete starting points for discussion." heroImage="/images/sections/insights.svg" heroImageAlt="Illustration representing technology insights" cards={insights.map((article, index) => { const photo = insightPhotos[index]; return { eyebrow: `${article.tag} · ${article.readTime}`, title: article.title, summary: article.excerpt, points: article.takeaways, image: photo.src, imageAlt: photo.alt }; })} cta="Discuss an initiative" />;
}
