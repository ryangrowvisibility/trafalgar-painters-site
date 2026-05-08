"use client";

const services = [
  {
    num: "I",
    title: "Interior Painting",
    description:
      "Interior painting is where colour, light, and the feel of a room are made or broken. Trafalgar Painters approaches interior projects with care for prep, for finish, and for the details that distinguish a professional result from a rushed one. Living spaces, bedrooms, kitchens, trim, ceilings — Quiara handles it with personal attention from first look to final coat.",
    tags: ["Living Spaces", "Trim", "Ceilings"],
  },
  {
    num: "II",
    title: "Exterior Painting",
    description:
      "Exterior work demands durability as much as appearance. Oakville homes face real seasonal exposure — proper preparation, quality primers, and paint suited to the substrate matter enormously. Trafalgar Painters takes exterior projects seriously, ensuring surfaces are clean, sound, and ready before paint ever touches them. The result is protection and curb appeal that lasts.",
    tags: ["Curb Appeal", "Weather-Resistant", "Prep-First"],
  },
  {
    num: "III",
    title: "Residential Projects",
    description:
      "Not every painting project fits neatly into interior or exterior — some span both, or involve accent walls, feature spaces, furniture, or architectural details that require a thoughtful approach. Quiara works with Oakville homeowners to understand the vision for each project and deliver results that earn the referrals Trafalgar Painters has built its reputation on.",
    tags: ["Custom", "Full-Home", "Feature Spaces"],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-32" style={{ background: "var(--background)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span
              className="block text-xs uppercase tracking-widest mb-4 font-semibold"
              style={{ color: "var(--accent)", letterSpacing: "0.14em" }}
            >
              Services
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
              Interior & Exterior.
              <br />
              <em style={{ fontWeight: 300, fontStyle: "italic" }}>Done with Care.</em>
            </h2>
          </div>
          <div
            className="text-sm leading-relaxed max-w-xs"
            style={{ color: "var(--muted)", fontFamily: "var(--font-body)" }}
          >
            Residential painting in Oakville, handled personally by Quiara.
            Every project earns the recommendation.
          </div>
        </div>

        <div className="flex flex-col gap-5">
          {services.map((svc) => (
            <div
              key={svc.num}
              className="group flex flex-col md:flex-row gap-6 md:gap-10 rounded-2xl p-8 transition-all duration-300"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
                (e.currentTarget as HTMLElement).style.background = "var(--surface-warm)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLElement).style.background = "var(--surface)";
              }}
            >
              {/* Roman numeral */}
              <div className="flex-shrink-0 w-16">
                <span
                  className="font-display font-300 text-5xl leading-none"
                  style={{ color: "var(--border)", fontStyle: "italic" }}
                >
                  {svc.num}
                </span>
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <h3
                    className="font-display font-600 text-xl"
                    style={{ color: "var(--foreground)", letterSpacing: "-0.01em" }}
                  >
                    {svc.title}
                  </h3>
                  {svc.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-medium px-2.5 py-1 rounded-full"
                      style={{
                        background: "oklch(0.52 0.1 55 / 0.08)",
                        color: "var(--accent)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {svc.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
