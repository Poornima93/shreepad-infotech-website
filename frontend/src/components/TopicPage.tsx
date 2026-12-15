import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { ReactNode } from "react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import styles from "./TopicPage.module.css";

export type TopicCard = {
  eyebrow: string;
  title: string;
  summary: string;
  points: string[];
  image: string;
  imageAlt: string;
  details?: string;
};

export default function TopicPage({
  eyebrow,
  title,
  accent,
  intro,
  cards,
  heroImage,
  heroImageAlt,
  cta = "Talk with our team",
  afterCards,
  gridClassName,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  cards: TopicCard[];
  heroImage: string;
  heroImageAlt: string;
  cta?: string;
  afterCards?: ReactNode;
  gridClassName?: string;
}) {
  return (
    <main className="inner-page">
      <SiteHeader />
      <section className="topic-page section-container">
        <div className={styles.hero}>
          <div className={`topic-intro ${styles.intro}`}>
            <span className="eyebrow"><span className="eyebrow-line" /> {eyebrow}</span>
            <h1>{title} <span className="serif-word">{accent}</span></h1>
            <p>{intro}</p>
          </div>
          <div className={styles.visual}>
            <Image src={heroImage} alt={heroImageAlt} width={900} height={620} priority />
            <span className={styles.glow} aria-hidden="true" />
          </div>
        </div>
        <div className={gridClassName ? `topic-grid ${gridClassName}` : "topic-grid"}>
          {cards.map((card) => (
            <article className="topic-card" key={card.title}>
              <Image className={styles.cardImage} src={card.image} alt={card.imageAlt} width={640} height={300} />
              <span className="topic-card-eyebrow">{card.eyebrow}</span>
              <h2>{card.title}</h2>
              <p>{card.summary}</p>
              <details className="topic-card-details">
                <summary>
                  <span className="topic-read-more">Read more</span>
                  <span className="topic-read-less">Read less</span>
                  <ArrowDown size={15} aria-hidden="true" />
                </summary>
                {card.details && <p>{card.details}</p>}
                <ul>{card.points.map((point) => <li key={point}><CheckCircle2 size={16} /><span>{point}</span></li>)}</ul>
              </details>
            </article>
          ))}
        </div>
        {afterCards}
        <div className="topic-cta">
          <div><span className="eyebrow"><span className="eyebrow-line" /> NEXT STEP</span><h2>Ready to explore this <span className="serif-word">with us?</span></h2></div>
          <Link className="button button-lime" href="/contact">{cta} <ArrowUpRight size={16} /></Link>
        </div>
        <Link className="back-link" href="/"> <ArrowRight size={14} /> Back to homepage</Link>
      </section>
      <SiteFooter />
    </main>
  );
}
