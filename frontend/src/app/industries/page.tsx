import type { Metadata } from "next";
import TopicPage from "@/components/TopicPage";
import { industries } from "@/lib/enterprise";

export const metadata: Metadata = {
  title: "Industries",
  description: "See how Shreepad Infotech applies engineering, AI, cloud, and security to the needs of key industries.",
  alternates: { canonical: "/industries" },
  openGraph: { title: "Industries We Serve | Shreepad Infotech", description: "Technology services tailored to the needs of finance, healthcare, manufacturing, public services, media, hospitality, education, and more.", url: "https://shreepad-infotech-website.vercel.app/industries" },
};

const industryPhotos: Record<string, { src: string; alt: string }> = {
  bfsi: { src: "/images/stock/banking-customer.jpg", alt: "Customer using a smartphone and bank card" },
  healthcare: { src: "/images/stock/healthcare-professional.jpg", alt: "Healthcare professional using a laptop in a clinic" },
  manufacturing: { src: "/images/stock/manufacturing-engineers.jpg", alt: "Engineers collaborating on equipment in a factory" },
  retail: { src: "/images/stock/retail-operations.jpg", alt: "Retail worker using a computer at a store counter" },
  hitech: { src: "/images/stock/technology-saas-team.jpg", alt: "Technology team members working at computer monitors" },
  public: { src: "/images/stock/public-transit.jpg", alt: "Passengers walking beside a city tram at a transit station" },
  government: { src: "/images/stock/government-sector.jpg", alt: "City hall building representing government and public services" },
  railway: { src: "/images/stock/railway-sector.jpg", alt: "Passenger train beside a railway platform" },
  media: { src: "/images/stock/media-sector.jpg", alt: "Film crew working with a professional cinema camera" },
  hospitality: { src: "/images/stock/hospitality-sector.jpg", alt: "Hotel team welcoming guests at a bright reception desk" },
  education: { src: "/images/stock/education-sector.jpg", alt: "Teacher guiding students during a classroom activity" },
};

export default function IndustriesPage() {
  return <TopicPage eyebrow="INDUSTRIES WE SERVE" title="Domain depth across" accent="essential sectors." intro="We connect sector context with practical engineering so digital programs address the workflows, regulations, and user expectations that matter in each industry." heroImage="/images/sections/industries.svg" heroImageAlt="Illustration representing the industries we serve" cards={industries.map((industry, index) => { const photo = industryPhotos[industry.id]; return { eyebrow: `${String(index + 1).padStart(2, "0")} · ${industry.label.toUpperCase()}`, title: industry.headline, summary: industry.summary, points: [...industry.imperatives, ...industry.focusAreas.map((area) => `Focus area: ${area}`)], image: photo.src, imageAlt: photo.alt }; })} gridClassName="industries-grid" cta="Discuss your industry" />;
}
