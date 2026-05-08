"use client";
import { useState, useEffect } from "react";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "oklch(0.97 0.012 60 / 0.94)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid oklch(0.84 0.018 55 / 0.7)" : "1px solid transparent",
      }}
    >
      <nav className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <a href="#" style={{ textDecoration: "none" }}>
          <span
            className="font-display font-600 text-xl"
            style={{ color: "var(--foreground)", letterSpacing: "-0.01em", fontStyle: "italic" }}
          >
            Trafalgar Painters
          </span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "Services", href: "#services" },
            { label: "Process", href: "#process" },
            { label: "Reviews", href: "#reviews" },
            { label: "FAQ", href: "#faq" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium transition-colors duration-200"
              style={{ color: "var(--muted)", textDecoration: "none" }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--foreground)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--muted)")}
            >
              {link.label}
            </a>
          ))}
        </div>
        <a
          href="tel:4162204237"
          className="text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 active:scale-95"
          style={{
            background: "var(--foreground)",
            color: "var(--background)",
            textDecoration: "none",
          }}
        >
          416-220-4237
        </a>
      </nav>
    </header>
  );
}
