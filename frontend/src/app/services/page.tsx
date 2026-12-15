import type { Metadata } from "next";
import TopicPage from "@/components/TopicPage";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore website development, AI agents, mobile apps, digital marketing, ERP, digital engineering, cloud, cybersecurity, consulting, and support from Shreepad Infotech.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Technology Services | Shreepad Infotech", description: "Explore website, AI, mobile, ERP, cloud, security, and IT services from Shreepad Infotech.", url: "https://shreepad-infotech-website.vercel.app/services" },
};

const servicePhotos: Record<string, { src: string; alt: string }> = {
  "ai-agents": { src: "/images/stock/ai-analytics-insight.jpg", alt: "Colleague reviewing business data for an AI workflow" },
  "digital-marketing": { src: "/images/stock/technology-saas-team.jpg", alt: "Digital product team collaborating around a screen" },
  "erp-system-software": { src: "/images/stock/engineering-pods.jpg", alt: "Software team planning an integrated business system" },
  "digital-engineering": { src: "/images/stock/software-engineering.jpg", alt: "Software engineer working at a multi-monitor development desk" },
  "ai-data": { src: "/images/stock/finance-analytics.jpg", alt: "Business analytics charts and reports on a desk" },
  "cloud-infrastructure": { src: "/images/stock/cloud-data-center.jpg", alt: "Rows of servers inside a data center" },
  cybersecurity: { src: "/images/stock/cybersecurity-engineer.jpg", alt: "Engineer monitoring code across multiple screens" },
  "enterprise-consulting": { src: "/images/stock/team-collaboration.jpg", alt: "Colleagues working together at a laptop in an office" },
  "managed-operations": { src: "/images/stock/it-helpdesk.jpg", alt: "Technology operations staff assisting colleagues" },
  "website-development": { src: "/images/stock/website-development.jpg", alt: "Web developer building a website on a laptop" },
  "mobile-app-development": { src: "/images/stock/mobile-app-development.jpg", alt: "Professional using a smartphone and laptop at work" },
  "it-support-helpdesk": { src: "/images/stock/it-operations-team.jpg", alt: "IT support team coordinating service operations" },
};

export default function ServicesPage() {
  return <TopicPage eyebrow="OUR CAPABILITIES" title="Integrated technology services" accent="built for outcomes." intro="Start with website development, AI agents, mobile apps, digital marketing, or ERP software. Our 12 connected capabilities support the next steps - from strategy and engineering to secure operations." heroImage="/images/sections/services.svg" heroImageAlt="Illustration representing Shreepad Infotech services" cards={services.map((service) => { const photo = servicePhotos[service.slug]; return { eyebrow: `PRACTICE ${service.number} · ${service.category}`, title: service.title, summary: service.text, details: service.intro + " " + service.details, points: [...service.deliverables, ...service.outcomes], image: photo.src, imageAlt: photo.alt }; })} cta="Request a capability briefing" />;
}
