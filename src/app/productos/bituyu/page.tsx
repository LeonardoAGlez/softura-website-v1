"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Megaphone,
  Store,
  TrendingUp,
  Eye,
  Users,
  Tag,
  ShoppingBag,
  Compass,
  Ticket,
  Sparkles,
  ChevronRight,
  ChevronDown,
  BarChart3,
  Smartphone,
  Globe,
  MessageCircle,
  Zap,
  Shield,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

/* ─── COLOR PALETTE ──────────────────────────────────────── */
const ACCENT = "#ff39bb";
const ACCENT_DARK = "#ff734e";
const ACCENT_GOLD = "#ffc644";
const BG = "#0a0a0a";
const TEXT = "#ffffff";

// Palette cycling for cards
const CARD_COLORS = ["#ff39bb", "#ff734e", "#ffc644"];

/* ─── ANIMATION VARIANTS ─────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ─── DATA ───────────────────────────────────────────────── */
const PROBLEMS = [
  {
    icon: Eye,
    text: "Los negocios locales tienen poca visibilidad digital",
  },
  {
    icon: Megaphone,
    text: "Dependen de redes sociales saturadas que no generan clientes reales",
  },
  {
    icon: MapPin,
    text: "Es difícil atraer clientes cercanos de forma constante y medible",
  },
];

const STEPS = [
  {
    number: "01",
    icon: Store,
    title: "Registra tu negocio",
    description: "Crea tu perfil en minutos. Sin complicaciones técnicas.",
  },
  {
    number: "02",
    icon: Tag,
    title: "Publica tus productos o promociones",
    description:
      "Sube tu catálogo, ofertas y lo que hace especial a tu negocio.",
  },
  {
    number: "03",
    icon: MapPin,
    title: "Aparece frente a clientes cercanos",
    description:
      "La geolocalización conecta tu negocio con personas que están cerca de ti.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Aumenta tus ventas",
    description:
      "Más visitas, más clientes, más ingresos. Así de simple.",
  },
];

const BENEFITS_BUSINESS = [
  { icon: Eye, text: "Más visibilidad local sin depender de algoritmos" },
  { icon: Users, text: "Aumento de clientes que están cerca de ti" },
  { icon: Megaphone, text: "Promoción directa que realmente convierte" },
  {
    icon: Smartphone,
    text: "Presencia digital profesional sin complicaciones",
  },
];

const BENEFITS_USERS = [
  { icon: Compass, text: "Descubrir negocios cercanos que no conocías" },
  { icon: Ticket, text: "Acceder a promociones exclusivas en tu zona" },
  { icon: Sparkles, text: "Experiencias locales únicas y personalizadas" },
];

const FEATURES = [
  {
    icon: ShoppingBag,
    title: "Catálogo digital",
    value:
      "Tu vitrina abierta 24/7. Muestra tus productos y servicios a miles de personas cercanas.",
  },
  {
    icon: Tag,
    title: "Publicación de promociones",
    value:
      "Lanza ofertas en segundos y llega a clientes que están listos para comprar.",
  },
  {
    icon: MapPin,
    title: "Geolocalización inteligente",
    value:
      "Aparece en el mapa de quienes te buscan. Visibilidad real, no likes vacíos.",
  },
  {
    icon: Store,
    title: "Perfil del negocio",
    value:
      "Tu identidad digital completa: horarios, ubicación, fotos, reseñas y más.",
  },
  {
    icon: MessageCircle,
    title: "Interacción con clientes",
    value:
      "Comunícate directamente con tus clientes. Resuelve dudas y cierra ventas al instante.",
  },
];

const FAQS = [
  {
    q: "¿Tiene costo registrar mi negocio?",
    a: "Bituyú ofrece un plan gratuito para que empieces a ganar visibilidad desde el primer día. También contamos con planes premium con funciones avanzadas para escalar tu negocio.",
  },
  {
    q: "¿Cómo se publican promociones?",
    a: "Es muy simple: desde tu panel de control puedes crear una promoción en menos de 2 minutos. Solo necesitas un título, descripción, y opcionalmente una imagen. Bituyú se encarga del resto.",
  },
  {
    q: "¿Necesito conocimientos técnicos?",
    a: "Para nada. Bituyú está diseñado para que cualquier persona pueda usarlo sin necesidad de saber de tecnología. Si sabes usar WhatsApp, sabes usar Bituyú.",
  },
  {
    q: "¿En qué ciudades está disponible?",
    a: "Actualmente Bituyú está disponible en Apizaco y ciudades cercanas del estado de Tlaxcala. Estamos expandiéndonos rápidamente a nuevas regiones de México.",
  },
];

const METRICS = [
  { value: "+100", label: "Negocios registrados" },
  { value: "+500", label: "Promociones publicadas" },
  { value: "+5K", label: "Usuarios activos" },
];

const TESTIMONIALS = [
  {
    name: "María González",
    business: "Pastelería La Dulce María",
    text: "Desde que estoy en Bituyú, recibo al menos 5 clientes nuevos por semana. Mis promociones llegan a personas que realmente están cerca de mi pastelería.",
  },
  {
    name: "Carlos Ramírez",
    business: "Barbería El Corte Perfecto",
    text: "Antes dependía solo de Facebook y casi nadie veía mis publicaciones. Con Bituyú, la gente me encuentra en el mapa y llega directo a mi local.",
  },
];

/* ─── FAQ ITEM COMPONENT ─────────────────────────────────── */
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left group cursor-pointer"
      >
        <span className="text-base md:text-lg font-medium text-white group-hover:text-[#ff39bb] transition-colors">
          {q}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-white/40 transition-transform duration-300 flex-shrink-0 ml-4 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-white/50 leading-relaxed text-sm md:text-base">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── ANIMATED COUNTER ───────────────────────────────────── */
function AnimatedMetric({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="text-center"
    >
      <div
        className="text-4xl md:text-5xl font-bold mb-2"
        style={{ color: ACCENT_GOLD }}
      >
        {value}
      </div>
      <div className="text-sm text-white/50">{label}</div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════ */
/*  MAIN PAGE COMPONENT                                      */
/* ═══════════════════════════════════════════════════════════ */
export default function BituyuProductPage() {
  return (
    <main
      className="relative overflow-hidden"
      style={{ background: BG, color: TEXT }}
    >
      {/* SVG grain filter */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="grain" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              stitchTiles="stitch"
              result="noise"
            />
            <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
            <feBlend in="SourceGraphic" in2="grayNoise" mode="overlay" result="blend" />
            <feComposite in="blend" in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
      </svg>
      {/* ──────────────────────────────────────────────────── */}
      {/* 1. HERO                                             */}
      {/* ──────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
        {/* Ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 80% 60% at 30% -10%, ${ACCENT}30 0%, transparent 60%)`,
          }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(#e6e1d7 1px, transparent 1px), linear-gradient(90deg, #e6e1d7 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-24 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-1.5 text-xs uppercase tracking-[0.2em] mb-8"
              style={{ color: ACCENT, borderColor: `${ACCENT}40` }}
            >
              <Zap className="w-3.5 h-3.5" />
              Producto estrella
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl xl:text-6xl font-light leading-tight tracking-tight mb-6"
            >
              Convierte tu negocio en una{" "}
              <span
                className="font-semibold"
                style={{
                  background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT_DARK}, ${ACCENT_GOLD})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                sucursal digital
              </span>{" "}
              y consigue más clientes locales
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-white/50 font-light leading-relaxed mb-10 max-w-xl"
            >
              Bituyú conecta tu negocio con personas cercanas a través de
              promociones, visibilidad y experiencias digitales.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Button
                asChild
                size="lg"
                className="h-13 rounded-full px-8 text-base font-medium"
                style={{
                  background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT_DARK})`,
                  color: "#0a0a0a",
                }}
              >
                <Link href="mailto:contacto@softura.com">
                  Solicitar demo
                  <ChevronRight className="ml-1 w-4 h-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="h-13 rounded-full px-8 text-base hover:bg-white/5 border border-white/10"
              >
                <Link href="mailto:contacto@softura.com">
                  Registrar mi negocio
                </Link>
              </Button>
            </motion.div>
          </div>

          {/* Right: mockup */}
          <motion.div
            initial={{ opacity: 0, x: 60, rotateY: -10 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative hidden lg:flex justify-center items-center"
          >
            <div
              className="absolute inset-0 rounded-3xl blur-3xl opacity-20"
              style={{
                background: `radial-gradient(circle at center, ${ACCENT}60 0%, transparent 70%)`,
              }}
            />
            <Image
              src="/bituyu-mockup-hero2.png"
              alt="Bituyú App - Plataforma de comercio local"
              width={520}
              height={520}
              className="relative z-10 drop-shadow-2xl rounded-2xl"
              priority
            />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-white/30 tracking-widest uppercase">
            Descubre más
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
          >
            <div
              className="w-1 h-2 rounded-full"
              style={{ background: ACCENT }}
            />
          </motion.div>
        </motion.div>
      </section>

      {/* ──────────────────────────────────────────────────── */}
      {/* 2. PROBLEMA                                         */}
      {/* ──────────────────────────────────────────────────── */}
      <section className="relative py-24 px-6 lg:px-12">
        <div className="max-w-5xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.25em] mb-4"
            style={{ color: ACCENT }}
          >
            El problema
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-light leading-tight tracking-tight mb-16"
          >
            ¿Por qué los negocios locales pierden clientes?
          </motion.h2>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="grid md:grid-cols-3 gap-8"
          >
            {PROBLEMS.map((p, idx) => {
              const Icon = p.icon;
              const cardColor = CARD_COLORS[idx % CARD_COLORS.length];
              return (
                <motion.div
                  key={idx}
                  custom={idx}
                  variants={fadeUp}
                  className="relative group p-8 rounded-2xl overflow-hidden transition-all duration-300"
                  style={{ border: `1px solid ${cardColor}20` }}
                >
                  {/* Blurred color glow background */}
                  <div
                    className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(ellipse 80% 60% at 50% 110%, ${cardColor}22 0%, transparent 70%)`,
                      filter: "blur(8px)",
                    }}
                  />
                  {/* Grain texture overlay */}
                  <div
                    className="absolute inset-0 rounded-2xl pointer-events-none opacity-[0.06]"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
                      backgroundSize: "150px 150px",
                    }}
                  />
                  {/* Hover glow intensify */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at 50% 0%, ${cardColor}18, transparent 65%)`,
                    }}
                  />
                  <div className="relative z-10">
                    <div
                      className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-6 border"
                      style={{
                        background: `${cardColor}15`,
                        borderColor: `${cardColor}30`,
                      }}
                    >
                      <Icon className="w-6 h-6" style={{ color: cardColor }} />
                    </div>
                    <p className="text-base text-white/70 leading-relaxed font-light">
                      {p.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────── */}
      {/* 3. SOLUCIÓN                                         */}
      {/* ──────────────────────────────────────────────────── */}
      <section className="relative py-24 px-6 lg:px-12 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${ACCENT}40 0%, transparent 70%)`,
          }}
        />
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.25em] mb-4"
            style={{ color: ACCENT }}
          >
            La solución
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl xl:text-5xl font-light leading-tight tracking-tight mb-8"
          >
            Bituyú es tu{" "}
            <span className="font-semibold" style={{ color: ACCENT }}>
              herramienta para generar clientes
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-lg md:text-xl text-white/50 leading-relaxed max-w-3xl mx-auto mb-10"
          >
            Bituyú es una plataforma que permite a los negocios crear su
            sucursal digital, publicar promociones y conectar con clientes
            cercanos en tiempo real. No es una red social más — es una
            herramienta de conversión real.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="inline-flex items-center gap-3 rounded-full border px-6 py-3 text-sm"
            style={{
              borderColor: `${ACCENT}30`,
              color: ACCENT,
              background: `${ACCENT}08`,
            }}
          >
            <Globe className="w-4 h-4" />
            Disponible en web y móvil — Apizaco, Tlaxcala y expandiéndose
          </motion.div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────── */}
      {/* 4. ¿CÓMO FUNCIONA?                                  */}
      {/* ──────────────────────────────────────────────────── */}
      <section className="relative py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p
              className="text-xs uppercase tracking-[0.25em] mb-4"
              style={{ color: ACCENT }}
            >
              Así de fácil
            </p>
            <h2 className="text-3xl md:text-4xl font-light leading-tight tracking-tight">
              ¿Cómo funciona Bituyú?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  className="relative group"
                >
                  {/* Connector */}
                  {idx < STEPS.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-full w-full h-px z-0"
                      style={{ background: `linear-gradient(to right, ${CARD_COLORS[idx % CARD_COLORS.length]}40, transparent)` }}
                    />
                  )}
                  <div
                    className="relative z-10 p-6 rounded-2xl overflow-hidden transition-all duration-300"
                    style={{ border: `1px solid ${CARD_COLORS[idx % CARD_COLORS.length]}25` }}
                  >
                    {/* Blurred color glow */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: `radial-gradient(ellipse 100% 80% at 0% 100%, ${CARD_COLORS[idx % CARD_COLORS.length]}18 0%, transparent 65%)`,
                        filter: "blur(6px)",
                      }}
                    />
                    {/* Grain texture */}
                    <div
                      className="absolute inset-0 pointer-events-none opacity-[0.05]"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                        backgroundSize: "120px 120px",
                      }}
                    />
                    <div className="relative z-10">
                      <div
                        className="text-4xl font-bold mb-4 leading-none"
                        style={{ color: CARD_COLORS[idx % CARD_COLORS.length] }}
                      >
                        {step.number}
                      </div>
                      <div
                        className="inline-flex items-center justify-center w-10 h-10 rounded-lg mb-4 border"
                        style={{
                          background: `${CARD_COLORS[idx % CARD_COLORS.length]}15`,
                          borderColor: `${CARD_COLORS[idx % CARD_COLORS.length]}30`,
                        }}
                      >
                        <Icon
                          className="w-5 h-5"
                          style={{ color: CARD_COLORS[idx % CARD_COLORS.length] }}
                        />
                      </div>
                      <h3 className="text-base font-semibold text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-white/40 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────── */}
      {/* 5. BENEFICIOS                                       */}
      {/* ──────────────────────────────────────────────────── */}
      <section className="relative py-24 px-6 lg:px-12 border-t border-white/5">
        <div
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            background: `radial-gradient(ellipse 60% 50% at 70% 50%, ${ACCENT}25 0%, transparent 70%)`,
          }}
        />
        <div className="relative max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p
              className="text-xs uppercase tracking-[0.25em] mb-4"
              style={{ color: ACCENT }}
            >
              Beneficios
            </p>
            <h2 className="text-3xl md:text-4xl font-light leading-tight tracking-tight">
              Diseñado para generar resultados reales
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16">
            {/* For businesses */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: `${ACCENT}15` }}
                >
                  <TrendingUp className="w-5 h-5" style={{ color: ACCENT }} />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  Para negocios
                </h3>
              </div>
              <div className="space-y-5">
                {BENEFITS_BUSINESS.map((b, idx) => {
                  const Icon = b.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      className="flex items-center gap-4 group"
                    >
                      <Icon
                        className="w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110"
                        style={{ color: ACCENT }}
                      />
                      <span className="text-white/70 group-hover:text-white/90 transition-colors">
                        {b.text}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* For users */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: `${ACCENT}15` }}
                >
                  <Smartphone className="w-5 h-5" style={{ color: ACCENT }} />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  Para usuarios
                </h3>
              </div>
              <div className="space-y-5">
                {BENEFITS_USERS.map((b, idx) => {
                  const Icon = b.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      className="flex items-center gap-4 group"
                    >
                      <Icon
                        className="w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110"
                        style={{ color: ACCENT }}
                      />
                      <span className="text-white/70 group-hover:text-white/90 transition-colors">
                        {b.text}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────── */}
      {/* 6. FEATURES                                         */}
      {/* ──────────────────────────────────────────────────── */}
      <section className="relative py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p
              className="text-xs uppercase tracking-[0.25em] mb-4"
              style={{ color: ACCENT }}
            >
              Funcionalidades
            </p>
            <h2 className="text-3xl md:text-4xl font-light leading-tight tracking-tight">
              Todo lo que tu negocio necesita para crecer
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5">
            {FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="group relative bg-[#0a0a0a] p-8 overflow-hidden transition-all duration-300"
                >
                  {/* Per-card blurred color glow */}
                  <div
                    className="absolute inset-0 pointer-events-none opacity-80"
                    style={{
                      background: `radial-gradient(ellipse 90% 70% at 10% 100%, ${CARD_COLORS[idx % CARD_COLORS.length]}14 0%, transparent 60%)`,
                      filter: "blur(10px)",
                    }}
                  />
                  {/* Grain texture */}
                  <div
                    className="absolute inset-0 pointer-events-none opacity-[0.045]"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                      backgroundSize: "130px 130px",
                    }}
                  />
                  {/* Hover top glow */}
                  <div
                    className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(ellipse 60% 40% at 50% 0%, ${CARD_COLORS[idx % CARD_COLORS.length]}12 0%, transparent 70%)`,
                    }}
                  />
                  <div className="relative z-10">
                    <div
                      className="inline-flex items-center justify-center w-10 h-10 rounded-lg mb-5 border"
                      style={{
                        background: `${CARD_COLORS[idx % CARD_COLORS.length]}15`,
                        borderColor: `${CARD_COLORS[idx % CARD_COLORS.length]}30`,
                      }}
                    >
                      <Icon className="w-5 h-5" style={{ color: CARD_COLORS[idx % CARD_COLORS.length] }} />
                    </div>
                    <h3 className="text-base font-semibold text-white mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-white/40 leading-relaxed">
                      {feat.value}
                    </p>
                  </div>
                  {/* Hover accent line */}
                  <div
                    className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-500"
                    style={{
                      background: `linear-gradient(to right, ${CARD_COLORS[idx % CARD_COLORS.length]}, transparent)`,
                    }}
                  />
                </motion.div>
              );
            })}
            {/* Extra empty cell for visual grid balance */}
            <div className="hidden lg:block bg-[#0a0a0a]" />
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────── */}
      {/* 7. DIFERENCIADOR                                    */}
      {/* ──────────────────────────────────────────────────── */}
      <section className="relative py-24 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-3xl p-10 md:p-16 border overflow-hidden"
            style={{
              borderColor: `${ACCENT}25`,
              background: `linear-gradient(135deg, ${ACCENT}08, transparent 60%)`,
            }}
          >
            {/* Decorative glow */}
            <div
              className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none"
              style={{ background: ACCENT }}
            />
            <p
              className="text-xs uppercase tracking-[0.25em] mb-6"
              style={{ color: ACCENT }}
            >
              ¿Por qué Bituyú?
            </p>
            <Shield
              className="w-10 h-10 mb-6"
              style={{ color: ACCENT }}
            />
            <h2 className="text-2xl md:text-3xl xl:text-4xl font-light leading-tight tracking-tight mb-6 text-white">
              A diferencia de otras plataformas, Bituyú está diseñado{" "}
              <span className="font-semibold" style={{ color: ACCENT }}>
                exclusivamente para negocios locales
              </span>
            </h2>
            <p className="text-white/50 leading-relaxed text-lg max-w-2xl">
              Nos enfocamos en visibilidad cercana y conversión real. No
              competimos con redes sociales — las complementamos llevando
              clientes reales a tu puerta.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────── */}
      {/* 8. PRUEBA SOCIAL                                    */}
      {/* ──────────────────────────────────────────────────── */}
      <section className="relative py-24 px-6 lg:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p
              className="text-xs uppercase tracking-[0.25em] mb-4"
              style={{ color: ACCENT }}
            >
              Resultados reales
            </p>
            <h2 className="text-3xl md:text-4xl font-light leading-tight tracking-tight">
              Negocios que ya están creciendo con Bituyú
            </h2>
          </motion.div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-8 mb-20 max-w-2xl mx-auto">
            {METRICS.map((m, idx) => (
              <AnimatedMetric key={idx} value={m.value} label={m.label} />
            ))}
          </div>

          {/* Testimonials */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative p-8 rounded-2xl border border-white/5 bg-white/[0.02]"
              >
                <div
                  className="absolute top-6 left-8 text-6xl font-serif leading-none opacity-15"
                  style={{ color: ACCENT }}
                >
                  &ldquo;
                </div>
                <p className="text-white/60 leading-relaxed mb-6 relative z-10 text-sm md:text-base">
                  {t.text}
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: `${ACCENT}20`, color: ACCENT }}
                  >
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {t.name}
                    </p>
                    <p className="text-xs text-white/40">{t.business}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────── */}
      {/* 9. CTA FINAL                                        */}
      {/* ──────────────────────────────────────────────────── */}
      <section className="relative py-24 px-6 lg:px-12 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 60% 50% at 50% 100%, ${ACCENT}20 0%, transparent 70%)`,
          }}
        />
        <div className="relative max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl xl:text-5xl font-light leading-tight tracking-tight mb-6">
              Empieza a{" "}
              <span className="font-semibold" style={{ color: ACCENT }}>
                vender más
              </span>{" "}
              hoy
            </h2>
            <p className="text-white/50 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
              Únete a los negocios locales que ya están creciendo con
              Bituyú. Sin complicaciones, sin conocimientos técnicos, sin
              excusas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="h-14 rounded-full px-10 text-base font-medium"
                style={{
                  background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT_DARK})`,
                  color: "#0a0a0a",
                }}
              >
                <Link href="mailto:contacto@softura.com">
                  Registrar mi negocio
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="h-14 rounded-full px-10 text-base hover:bg-white/5 border border-white/10"
              >
                <Link href="mailto:contacto@softura.com">
                  Solicitar demo
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────── */}
      {/* 10. FAQ                                              */}
      {/* ──────────────────────────────────────────────────── */}
      <section className="relative py-24 px-6 lg:px-12 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p
              className="text-xs uppercase tracking-[0.25em] mb-4"
              style={{ color: ACCENT }}
            >
              Preguntas frecuentes
            </p>
            <h2 className="text-3xl md:text-4xl font-light leading-tight tracking-tight">
              ¿Tienes dudas? Te resolvemos
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="border-t border-white/10"
          >
            {FAQS.map((faq, idx) => (
              <FaqItem key={idx} q={faq.q} a={faq.a} />
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 text-center"
          >
            <p className="text-white/40 text-sm mb-4">
              ¿Tienes otra pregunta?
            </p>
            <Link
              href="mailto:contacto@softura.com"
              className="inline-flex items-center gap-2 text-sm hover:gap-3 transition-all"
              style={{ color: ACCENT }}
            >
              Contáctanos directamente{" "}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
