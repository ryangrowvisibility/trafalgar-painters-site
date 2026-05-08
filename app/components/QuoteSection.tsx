export default function QuoteSection() {
  return (
    <section className="py-28" style={{ background: "var(--ink-dark)" }}>
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div
          className="font-display text-6xl leading-none mb-6"
          style={{ color: "oklch(0.52 0.1 55 / 0.5)", fontStyle: "italic" }}
        >
          &ldquo;
        </div>
        <blockquote
          className="font-display text-2xl md:text-3xl leading-snug mb-8"
          style={{
            color: "var(--ink-dark-text)",
            fontWeight: 400,
            letterSpacing: "-0.01em",
            fontStyle: "italic",
          }}
        >
          Quiara has been amazing to work with. I recommend Trafalgar Painters
          to anyone in Oakville who needs painting work done.
        </blockquote>
        <div className="flex items-center justify-center gap-3">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((i) => (
              <svg key={i} width="17" height="17" viewBox="0 0 24 24" fill="oklch(0.65 0.1 60)">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            ))}
          </div>
          <span
            className="text-sm font-medium"
            style={{ color: "oklch(0.60 0.01 55)" }}
          >
            Jordan P. — Oakville Client, Interior/Exterior Painting
          </span>
        </div>
      </div>
    </section>
  );
}
