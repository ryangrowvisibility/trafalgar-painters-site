"use client";
import { useEffect, useRef } from "react";

const steps = [
  {
    n: "1",
    title: "Initial Call",
    body: "Contact Trafalgar Painters and describe your project. Quiara listens carefully and asks the right questions to understand scope, surface type, and your vision for the finished result.",
  },
  {
    n: "2",
    title: "Walk-Through",
    body: "Quiara visits your Oakville home to assess the surfaces, note any prep work needed, and understand the environment. An in-person look ensures the estimate reflects reality.",
  },
  {
    n: "3",
    title: "Honest Quote",
    body: "A clear, detailed quote covering preparation, materials, coats, and timeline. No guesswork, no padding for unknowns — everything is scoped properly upfront.",
  },
  {
    n: "4",
    title: "Surface Preparation",
    body: "Preparation is where professional work separates from rushed work. Cleaning, patching, sanding, priming — whatever the substrate needs to hold a lasting, even finish.",
  },
  {
    n: "5",
    title: "Painting",
    body: "The actual painting, carried out carefully and completely. The right paint for the surface, applied with attention to edges, coverage, and the details that define the final appearance.",
  },
  {
    n: "6",
    title: "Walk-Back",
    body: "Quiara walks through the completed project with you. Any final touches are addressed before leaving. You should be genuinely pleased with the result — that&apos;s the point.",
  },
];

export default function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = ref.current?.querySelectorAll<HTMLElement>(".tp-step");
    if (!items) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const d = parseInt(el.dataset.delay || "0");
            setTimeout(() => {
              el.style.opacity = "1";
              el.style.transform = "translateY(0)";
            }, d);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(18px)";
      el.style.transition = "opacity 0.6s cubic-bezier(0.23,1,0.32,1), transform 0.6s cubic-bezier(0.23,1,0.32,1)";
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="process"
      className="py-32"
      style={{ background: "var(--surface-warm)" }}
      ref={ref}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <span
            className="block text-xs uppercase tracking-widest mb-4 font-semibold"
            style={{ color: "var(--accent)", letterSpacing: "0.14em" }}
          >
            How It Works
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
            From First Call to
            <br />
            <em style={{ fontWeight: 300, fontStyle: "italic" }}>Perfect Finish.</em>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div
              key={step.n}
              className="tp-step rounded-2xl p-7"
              data-delay={String(i * 70)}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              <div
                className="font-display font-700 text-4xl mb-5 leading-none"
                style={{ color: "var(--accent)", opacity: 0.45 }}
              >
                {step.n}
              </div>
              <h3
                className="font-display font-600 text-lg mb-2"
                style={{ color: "var(--foreground)", letterSpacing: "-0.01em" }}
              >
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
