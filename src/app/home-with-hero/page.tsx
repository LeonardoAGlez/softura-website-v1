"use client";

import Header from "@/components/Header";
import { Component as HeroSection } from "@/components/ui/hero-section";
import ServicesSection from "@/components/ServicesSection";
import ValueProposition from "@/components/ValueProposition";
import ClientsSection from "@/components/ClientsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import RevealOnScroll from "@/components/ui/reveal-on-scroll";

export default function HomeWithNewHero() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Premium Hero with advanced animations */}
      <RevealOnScroll once amount={0.3}>
        <HeroSection />
      </RevealOnScroll>

      {/* Rest of sections continue as before */}
      <RevealOnScroll direction="up" amount={0.25}>
        <ServicesSection />
      </RevealOnScroll>
      <RevealOnScroll direction="up" amount={0.25}>
        <ValueProposition />
      </RevealOnScroll>
      <RevealOnScroll direction="up" amount={0.25}>
        <ClientsSection />
      </RevealOnScroll>
      <RevealOnScroll direction="up" amount={0.25}>
        <CTASection />
      </RevealOnScroll>
      <RevealOnScroll direction="up" amount={0.25}>
        <Footer />
      </RevealOnScroll>
    </main>
  );
}
