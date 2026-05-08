"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Where does Trafalgar Painters work?",
    a: "Primarily Oakville. If you're nearby and curious whether we cover your area, just call and ask — Quiara will give you a straight answer quickly.",
  },
  {
    q: "Who does the painting — is it Quiara directly?",
    a: "Yes. Trafalgar Painters is Quiara's business and Quiara is on every job. When you book Trafalgar Painters, you're working directly with the person whose name and reputation is on the work.",
  },
  {
    q: "Do you do both interior and exterior painting?",
    a: "Yes, both. Interior projects include walls, ceilings, trim, doors, and feature spaces. Exterior work includes siding, fascia, soffits, doors, and deck/fence painting where appropriate.",
  },
  {
    q: "What hours are you available?",
    a: "Trafalgar Painters is available daily, closing at 8pm. Call any day within those hours and Quiara will pick up or get back to you shortly.",
  },
  {
    q: "Do you offer free estimates?",
    a: "Yes. Quiara will visit the property, walk through the project, and provide a clear estimate before any work is agreed to. No pressure, no obligation.",
  },
  {
    q: "How much prep work is involved before painting starts?",
    a: "As much as the surface requires. Trafalgar Painters takes preparation seriously — proper cleaning, filling, sanding, and priming are part of the job, not shortcuts to skip. The quote will reflect whatever prep is needed.",
  },
  {
    q: "How do I get in touch?",
    a: "Call 416-220-4237. Quiara answers personally. Describe your project and we'll arrange a time to see it.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-32" style={{ background: "var(--background)" }}>
      <div className="max-w-3xl mx-auto px-6">
        <div className="mb-16">
          <span
            className="block text-xs uppercase tracking-widest mb-4 font-semibold"
            style={{ color: "var(--accent)", letterSpacing: "0.14em" }}
          >
            Questions
          </span>
          <h2
            className="font-display leading-tight"
            style={{
              fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
              fontWeight: 700,
              color: "var(--foreground)",
              letterSpacing: "-0.02em",
            }}
          >
            Frequently Asked
          </h2>
        </div>

        <div className="flex flex-col">
          {faqs.map((faq, idx) => (
            <div key={idx} style={{ borderTop: "1px solid var(--border)" }}>
              <button
                onClick={() => setOpen(open === idx ? null : idx)}
                className="w-full flex items-center justify-between py-5 text-left"
                aria-expanded={open === idx}
                style={{ background: "transparent", border: "none", cursor: "pointer" }}
              >
                <span
                  className="font-display font-600 text-base pr-8"
                  style={{ color: "var(--foreground)", letterSpacing: "-0.01em" }}
                >
                  {faq.q}
                </span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{
                    color: "var(--muted)",
                    flexShrink: 0,
                    transform: open === idx ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.22s cubic-bezier(0.23,1,0.32,1)",
                  }}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              {open === idx && (
                <p className="pb-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {faq.a}
                </p>
              )}
            </div>
          ))}
          <div style={{ borderTop: "1px solid var(--border)" }} />
        </div>
      </div>
    </section>
  );
}
