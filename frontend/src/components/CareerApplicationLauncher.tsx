"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import CareerApplicationModal from "@/components/CareerApplicationModal";

export default function CareerApplicationLauncher() {
  const [open, setOpen] = useState(false);

  return (
    <section className="topic-cta" aria-labelledby="career-application-title">
      <div>
        <span className="eyebrow"><span className="eyebrow-line" /> CAREER APPLICATION</span>
        <h2 id="career-application-title">Ready to join <span className="serif-word">our team?</span></h2>
        <p>Share your details and upload a PDF, DOC, or DOCX resume for review.</p>
      </div>
      <button className="button button-lime" type="button" onClick={() => setOpen(true)}>
        Open application form <ArrowUpRight size={16} />
      </button>
      <CareerApplicationModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
