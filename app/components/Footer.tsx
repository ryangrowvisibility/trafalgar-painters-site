export default function Footer() {
  return (
    <footer
      className="py-10"
      style={{
        background: "var(--ink-dark)",
        borderTop: "1px solid oklch(0.26 0.02 40)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <span
            className="font-display font-600 text-lg"
            style={{ color: "var(--ink-dark-text)", letterSpacing: "-0.01em", fontStyle: "italic" }}
          >
            Trafalgar Painters
          </span>
          <p className="text-xs mt-1" style={{ color: "oklch(0.42 0.01 55)" }}>
            Oakville, Ontario &nbsp;·&nbsp; Interior & Exterior Painting &nbsp;·&nbsp; Daily until 8pm
          </p>
        </div>
        <div className="flex flex-col items-center md:items-end gap-1">
          <a
            href="tel:4162204237"
            className="text-sm font-semibold"
            style={{ color: "var(--accent-light)", textDecoration: "none" }}
          >
            416-220-4237
          </a>
          <p className="text-xs" style={{ color: "oklch(0.36 0.01 55)" }}>
            © {new Date().getFullYear()} Trafalgar Painters
          </p>
        </div>
      </div>
    </footer>
  );
}
