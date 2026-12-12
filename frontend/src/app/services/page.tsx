import type { Metadata } from "next";
import TopicPage from "@/components/TopicPage";
import { services } from "@/lib/services";

export const metadata: Metadata = { title: "Services | Shreepad Infotech", description: "Explore Shreepad Infotech's digital engineering, AI, cloud, cybersecurity, consulting, and managed operations capabilities." };

export default function ServicesPage() {
  return <TopicPage eyebrow="OUR CAPABILITIES" title="Integrated technology services" accent="built for outcomes." intro="From the first strategy conversation through launch and long-term operations, our six practices combine to solve complex business and technology challenges." heroImage="/images/sections/services.svg" heroImageAlt="Layered digital service architecture connecting cloud, data, security, and product engineering" cards={services.map((service) => ({ eyebrow: `PRACTICE ${service.number} · ${service.category}`, title: service.title, summary: service.intro + " " + service.details, points: [...service.deliverables, ...service.outcomes], image: service.image, imageAlt: `${service.title} visual` }))} cta="Request a capability briefing" />;
}
