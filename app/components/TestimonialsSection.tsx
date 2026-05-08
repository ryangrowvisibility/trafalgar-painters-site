const testimonials = [
  {
    name: "Jordan P.",
    city: "Oakville",
    service: "Interior/Exterior Painting",
    quote:
      "Quiara has been amazing to work with. From the first walk-through to the final coat, the process was smooth and the results were exactly what we hoped for. Would recommend Trafalgar Painters to anyone in Oakville.",
    featured: true,
  },
  {
    name: "M. Beaumont",
    city: "Oakville",
    service: "Interior Painting",
    quote:
      "Hired Quiara for a full interior refresh — living room, hallway, kitchen, and two bedrooms. Clean work, careful around trim and edges, and the finish looked genuinely professional. Exactly what we needed.",
    featured: false,
  },
  {
    name: "S. Hartley",
    city: "Oakville",
    service: "Exterior Painting",
    quote:
      "Our exterior needed significant prep work before painting could even start. Quiara identified everything that needed addressing and handled it properly. The final result held up through the season without any issues.",
    featured: false,
  },
  {
    name: "L. Fontaine",
    city: "Oakville",
    service: "Residential Painting",
    quote:
      "Personal, responsive, and thorough. Quiara communicated clearly throughout the project and delivered exactly what was promised. I'd hire Trafalgar Painters again without hesitation.",
    featured: false,
  },
];

export default function TestimonialsSection() {
  return (
    <section id="reviews" className="py-32" style={{ background: "var(--background)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <span
            className="block text-xs uppercase tracking-widest mb-4 font-semibold"
            style={{ color: "var(--accent)", letterSpacing: "0.14em" }}
          >
            Reviews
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
            Oakville Homeowners.
            <br />
            <em style={{ fontWeight: 300, fontStyle: "italic" }}>Their Words.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl p-8"
              style={{
                background: t.featured ? "var(--ink-dark)" : "var(--surface)",
                border: t.featured
                  ? "1px solid oklch(0.28 0.02 40)"
                  : "1px solid var(--border)",
              }}
            >
              <div className="flex mb-5">
                {[1,2,3,4,5].map((i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="oklch(0.65 0.1 60)">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>
              <blockquote
                className="font-display text-base leading-relaxed mb-6"
                style={{
                  color: t.featured ? "var(--ink-dark-text)" : "var(--foreground)",
                  fontStyle: "italic",
                  fontWeight: t.featured ? 400 : 400,
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center font-display font-600 text-sm flex-shrink-0"
                  style={{ background: "var(--accent)", color: "var(--background)" }}
                >
                  {t.name[0]}
                </div>
                <div>
                  <div
                    className="font-display font-600 text-sm"
                    style={{
                      color: t.featured ? "var(--ink-dark-text)" : "var(--foreground)",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {t.name}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: t.featured ? "oklch(0.48 0.01 55)" : "var(--muted)" }}
                  >
                    {t.city} — {t.service}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center text-sm" style={{ color: "var(--muted)" }}>
          ★★★★★ 5.0 Google Rating · Oakville, Ontario
        </div>
      </div>
    </section>
  );
}
