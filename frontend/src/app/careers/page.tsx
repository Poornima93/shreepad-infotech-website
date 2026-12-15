import type { Metadata } from "next";
import TopicPage from "@/components/TopicPage";
import CareerApplicationLauncher from "@/components/CareerApplicationLauncher";

export const metadata: Metadata = {
  title: "Careers",
  description: "Explore career tracks at Shreepad Infotech and connect with our hiring team.",
  alternates: { canonical: "/careers" },
  openGraph: { title: "Careers | Shreepad Infotech", description: "Explore career tracks at Shreepad Infotech and connect with our hiring team.", url: "https://shreepad-infotech-website.vercel.app/careers" },
};

const roles = ["Full-Stack & Platform Engineers", "Cloud & DevSecOps Architects", "AI, Data & Analytics Specialists", "Product Designers & QA Leads"];

export default function CareersPage() {
  return <TopicPage eyebrow="CAREERS AT SHREEPAD INFOTECH" title="Build meaningful systems" accent="alongside curious minds." intro="We value people who care about code quality, user clarity, and client trust. Our teams bring engineering, design, architecture, and problem-solving together to deliver useful technology." cards={[
    { eyebrow: "WHO THRIVES HERE", title: "People who make complex work clear", summary: "We welcome thoughtful builders who enjoy learning, sharing ideas, and taking responsibility for the quality of what they ship.", points: ["Care about maintainable, well-crafted work", "Communicate clearly with teammates and clients", "Stay curious about new tools while grounding choices in user needs"], image: "/images/stock/career-growth.jpg", imageAlt: "Professional working on a laptop with colleagues nearby" },
    { eyebrow: "CAREER TRACKS", title: "Skills that move digital work forward", summary: "We work across product engineering, cloud operations, data, security, design, and quality engineering.", points: roles, image: "/images/stock/career-paths.jpg", imageAlt: "Colleagues working together in a modern office" },
    { eyebrow: "HOW TO INTRODUCE YOURSELF", title: "Share your profile with our team", summary: "Tell us what kind of problems you like solving, the work you have done, and where you hope to grow. The hiring team can review your background and follow up when there is a suitable opportunity.", points: ["Include a current resume in PDF, DOC, or DOCX format", "Add links to a portfolio, GitHub, or relevant project work", "Contact the team for role and application details"], image: "/images/stock/candidate-resume.jpg", imageAlt: "Recruiter reviewing a candidate resume" },
  ]} heroImage="/images/sections/careers.svg" heroImageAlt="Illustration representing careers at Shreepad Infotech" afterCards={<CareerApplicationLauncher />} cta="Contact the hiring team" />;
}
