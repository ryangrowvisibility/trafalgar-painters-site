import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      className="min-h-[100dvh] flex flex-col relative overflow-hidden"
      style={{ background: "var(--background)", paddingTop: "80px" }}
    >
      {/* Subtle warm texture dots */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(oklch(0.84 0.018 55 / 0.5) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 py-20 relative z-10 flex-1 flex flex-col lg:flex-row items-center gap-16">
        {/* Left — editorial typography */}
        <div className="flex-1">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-8 uppercase tracking-widest"
            style={{
              background: "oklch(0.52 0.1 55 / 0.1)",
              color: "var(--accent)",
              border: "1px solid oklch(0.52 0.1 55 / 0.2)",
              letterSpacing: "0.12em",
            }}
          >
            Oakville, ON
          </div>

          <h1
            className="font-display leading-none mb-3"
            style={{
              fontSize: "clamp(3rem, 7vw, 5.5rem)",
              fontWeight: 700,
              color: "var(--foreground)",
              letterSpacing: "-0.02em",
            }}
          >
            Oakville&apos;s
            <br />
            <em
              style={{
                fontStyle: "italic",
                fontWeight: 300,
                color: "var(--accent)",
              }}
            >
              Painter Quiara.
            </em>
          </h1>

          <div
            className="w-16 h-0.5 mb-8"
            style={{ background: "var(--accent)" }}
          />

          <p
            className="text-lg leading-relaxed mb-5"
            style={{
              color: "var(--muted)",
              maxWidth: "44ch",
              fontFamily: "var(--font-body)",
            }}
          >
            Trafalgar Painters brings hands-on, personal painting service to Oakville
            homes. Interior, exterior — every project receives Quiara&apos;s full attention and
            a result that earns recommendations.
          </p>

          <p
            className="text-base leading-relaxed mb-10"
            style={{
              color: "var(--muted)",
              maxWidth: "44ch",
              fontFamily: "var(--font-body)",
            }}
          >
            Available daily, closing at 8pm. Call and describe your project — Quiara
            responds personally.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="tel:4162204237"
              className="inline-flex items-center gap-3 px-7 py-4 rounded-full font-semibold text-base transition-all duration-200 active:scale-95"
              style={{
                background: "var(--foreground)",
                color: "var(--background)",
                textDecoration: "none",
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.4a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.46 17.32z"/></svg>
              416-220-4237
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-semibold text-base transition-all duration-200 active:scale-95"
              style={{
                background: "transparent",
                color: "var(--foreground)",
                border: "1.5px solid var(--border)",
                textDecoration: "none",
              }}
            >
              Our Services
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </div>

          {/* Hours note */}
          <div className="mt-8 flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: "oklch(0.55 0.12 145)" }}
            />
            <span className="text-sm" style={{ color: "var(--muted)" }}>
              Open daily — closes 8pm
            </span>
          </div>
        </div>

        {/* Right — photo with warm frame */}
        <div className="w-full lg:w-[420px] xl:w-[480px] flex-shrink-0">
          {/* Double-bezel outer shell */}
          <div
            className="p-2 rounded-3xl"
            style={{
              background: "oklch(0.84 0.018 55 / 0.3)",
              border: "1px solid oklch(0.84 0.018 55 / 0.5)",
            }}
          >
            {/* Inner frame */}
            <div
              className="relative overflow-hidden rounded-2xl"
              style={{ aspectRatio: "4/5" }}
            >
              <Image
                src="/images/photo1.jpg"
                alt="Trafalgar Painters — Oakville residential painting by Quiara"
                fill
                style={{ objectFit: "cover", objectPosition: "center" }}
                priority
              />
              {/* Bottom overlay */}
              <div
                className="absolute bottom-0 left-0 right-0 px-6 py-5"
                style={{
                  background: "linear-gradient(to top, oklch(0.13 0.02 40 / 0.85), transparent)",
                }}
              >
                <div
                  className="font-display font-600 text-lg"
                  style={{ color: "oklch(0.92 0.012 55)", letterSpacing: "-0.01em" }}
                >
                  Trafalgar Painters
                </div>
                <div
                  className="text-sm"
                  style={{ color: "oklch(0.70 0.01 55)" }}
                >
                  Oakville, Ontario
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
