import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import QuoteSection from "./components/QuoteSection";
import ProcessSection from "./components/ProcessSection";
import TestimonialsSection from "./components/TestimonialsSection";
import StandardsSection from "./components/StandardsSection";
import FAQSection from "./components/FAQSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Trafalgar Painters",
            telephone: "+14162204237",
            employee: { "@type": "Person", name: "Quiara" },
            areaServed: ["Oakville"],
            openingHours: "Mo-Su 00:00-20:00",
            priceRange: "$$",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "5",
              reviewCount: "1",
            },
            description:
              "Trafalgar Painters — Oakville residential interior and exterior painting by Quiara. Hands-on personal service, daily until 8pm.",
          }),
        }}
      />
      <NavBar />
      <main>
        <HeroSection />
        <ServicesSection />
        <QuoteSection />
        <ProcessSection />
        <TestimonialsSection />
        <StandardsSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
