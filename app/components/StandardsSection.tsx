export default function StandardsSection() {
  return (
    <section className="py-32" style={{ background: "var(--surface-warm)" }}>
      <div className="max-w-4xl mx-auto px-6">
        <span
          className="block text-xs uppercase tracking-widest mb-6 font-semibold"
          style={{ color: "var(--accent)", letterSpacing: "0.14em" }}
        >
          The Standard
        </span>
        <h2
          className="font-display leading-tight mb-10"
          style={{
            fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
            fontWeight: 700,
            color: "var(--foreground)",
            letterSpacing: "-0.02em",
          }}
        >
          Why Oakville Homeowners
          <br />
          <em style={{ fontWeight: 300, fontStyle: "italic" }}>Recommend Quiara.</em>
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {[
            {
              title: "Personal Involvement",
              body: "Trafalgar Painters is Quiara's business, and Quiara is on every job. There's no team of subcontractors with varying skill levels — when you hire Trafalgar Painters, you get the person who has earned those recommendations directly. That accountability matters.",
            },
            {
              title: "Preparation Before Painting",
              body: "Paint is only as good as the surface beneath it. Thorough cleaning, filling, sanding, and priming are what separate a finish that lasts from one that doesn't. Trafalgar Painters doesn't cut the steps that matter — the prep is part of the work.",
            },
            {
              title: "Attention to Detail",
              body: "The edges, the trim lines, the second coat — these are where professional painting shows itself. Quiara works carefully through every stage, which is why clients notice the difference and why the referrals happen without prompting.",
            },
            {
              title: "Clear Communication",
              body: "From the first conversation to the final walk-through, you know what to expect. No surprises in scope, timeline, or price. Quiara communicates clearly and responds personally — no phone tag, no waiting days for a reply.",
            },
          ].map((item) => (
            <div key={item.title}>
              <div className="w-8 h-0.5 mb-4" style={{ background: "var(--accent)" }} />
              <h3
                className="font-display font-600 text-lg mb-3"
                style={{ color: "var(--foreground)", letterSpacing: "-0.01em" }}
              >
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
