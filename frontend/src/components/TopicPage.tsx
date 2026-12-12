import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export type TopicCard = {
  eyebrow: string;
  title: string;
  summary: string;
  points: string[];
};

export default function TopicPage({
  eyebrow,
  title,
  accent,
  intro,
  cards,
  cta = "Talk with our team",
}: {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  cards: TopicCard[];
  cta?: string;
}) {
  return (
    <main className="inner-page">
      <SiteHeader />
      <section className="topic-page section-container">
        <div className="topic-intro">
          <span className="eyebrow"><span className="eyebrow-line" /> {eyebrow}</span>
          <h1>{title} <span className="serif-word">{accent}</span></h1>
          <p>{intro}</p>
        </div>
        <div className="topic-grid">
          {cards.map((card) => (
            <article className="topic-card" key={card.title}>
              <span className="topic-card-eyebrow">{card.eyebrow}</span>
              <h2>{card.title}</h2>
              <p>{card.summary}</p>
              <ul>{card.points.map((point) => <li key={point}><CheckCircle2 size={16} /><span>{point}</span></li>)}</ul>
            </article>
          ))}
        </div>
        <div className="topic-cta">
          <div><span className="eyebrow"><span className="eyebrow-line" /> NEXT STEP</span><h2>Ready to explore this <span className="serif-word">with us?</span></h2></div>
          <Link className="button button-lime" href="/contact" target="_blank" rel="noreferrer">{cta} <ArrowUpRight size={16} /></Link>
        </div>
        <Link className="back-link" href="/"> <ArrowRight size={14} /> Back to homepage</Link>
      </section>
      <SiteFooter />
    </main>
  );
}
