import type { Metadata } from "next";
import TopicPage from "@/components/TopicPage";
import { industries } from "@/lib/enterprise";
import { services } from "@/lib/services";

export const metadata: Metadata = { title: "Industries | Shreepad Infotech", description: "See how Shreepad Infotech applies engineering, AI, cloud, and security to the needs of key industries." };

export default function IndustriesPage() {
  return <TopicPage eyebrow="INDUSTRIES WE SERVE" title="Domain depth across" accent="essential sectors." intro="We connect sector context with practical engineering so digital programs address the workflows, regulations, and user expectations that matter in each industry." heroImage="/images/sections/industries.svg" heroImageAlt="Connected industry panels for finance, healthcare, manufacturing, retail, technology, and public services" cards={industries.map((industry) => { const service = services.find((item) => item.slug === industry.recommendedSlug) ?? services[0]; return { eyebrow: industry.label.toUpperCase(), title: industry.headline, summary: industry.summary, points: [...industry.imperatives, ...industry.focusAreas.map((area) => `Focus area: ${area}`)], image: service.image, imageAlt: `${industry.label} technology illustration` }; })} cta="Discuss your industry" />;
}
