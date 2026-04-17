import { Component as HeroSection } from "@/components/ui/hero-section";
import SkewCards from "@/components/ui/gradient-card-showcase";
import DifferentialValue from "@/components/ui/differential-value";
import LogoCarouselSection from "@/components/ui/logo-carousel-section";
import TestimonialsSection from "@/components/ui/testimonials-section";
import RevealOnScroll from "@/components/ui/reveal-on-scroll";
import { CallToAction } from "@/components/ui/cta-3";
import { Footer } from "@/components/ui/footer-section";

export default function Home() {
  return (
    <main className="relative text-[#e6e1d7] overflow-hidden">
      <RevealOnScroll once amount={0.3}>
        <HeroSection />
      </RevealOnScroll>

      <RevealOnScroll direction="up" amount={0.25}>
        <SkewCards />
      </RevealOnScroll>

      <RevealOnScroll direction="up" amount={0.25}>
        <DifferentialValue />
      </RevealOnScroll>

      <RevealOnScroll direction="up" amount={0.25}>
        <LogoCarouselSection />
      </RevealOnScroll>

      <RevealOnScroll direction="up" amount={0.25}>
        <TestimonialsSection />
      </RevealOnScroll>

      <RevealOnScroll direction="up" amount={0.25}>
        <CallToAction />
      </RevealOnScroll>
    </main>
  );
}
