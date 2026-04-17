"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ChevronRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CallToAction } from "@/components/ui/cta-3";

export interface ServiceFeature {
    icon: React.ElementType;
    title: string;
    description: string;
}

export interface ServiceStep {
    number: string;
    title: string;
    description: string;
}

export interface ServiceBenefit {
    title: string;
    description: string;
}

export interface ServicePageProps {
    category: string;
    title: string;
    subtitle: string;
    heroDescription: string;
    accentColorFrom: string;
    accentColorTo: string;
    icon: React.ElementType;
    features: ServiceFeature[];
    steps: ServiceStep[];
    benefits: ServiceBenefit[];
    ctaTitle?: string;
    ctaDescription?: string;
}

export function ServicePageTemplate({
    category,
    title,
    subtitle,
    heroDescription,
    accentColorFrom,
    accentColorTo,
    icon: HeroIcon,
    features,
    steps,
    benefits,
}: ServicePageProps) {
    return (
        <main className="relative text-[#e6e1d7] overflow-hidden bg-[#0a0a0a]">
            {/* ─── HERO ─────────────────────────────────────────────────── */}
            <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-16">
                {/* Ambient background glow */}
                <div
                    className="absolute inset-0 opacity-20 pointer-events-none"
                    style={{
                        background: `radial-gradient(ellipse 80% 60% at 50% -10%, ${accentColorFrom}55 0%, transparent 70%)`,
                    }}
                />
                {/* Grid pattern overlay */}
                <div
                    className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{
                        backgroundImage:
                            "linear-gradient(#e6e1d7 1px, transparent 1px), linear-gradient(90deg, #e6e1d7 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />

                <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-24">
                    <div className="max-w-4xl">
                        {/* Category badge */}
                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="text-xs uppercase tracking-[0.25em] mb-6"
                            style={{ color: accentColorFrom }}
                        >
                            {category}
                        </motion.p>

                        {/* Icon */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl border border-white/10 mb-8"
                            style={{
                                background: `linear-gradient(135deg, ${accentColorFrom}22, ${accentColorTo}22)`,
                            }}
                        >
                            <HeroIcon className="w-8 h-8" style={{ color: accentColorFrom }} />
                        </motion.div>

                        {/* Title */}
                        <motion.h1
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.15 }}
                            className="text-5xl md:text-6xl xl:text-7xl font-light leading-tight tracking-tight mb-6"
                        >
                            {title}
                        </motion.h1>

                        {/* Subtitle */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.25 }}
                            className="text-xl md:text-2xl text-white/50 font-light leading-relaxed mb-6 max-w-2xl"
                        >
                            {subtitle}
                        </motion.p>

                        {/* Description */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.32 }}
                            className="text-base text-white/40 leading-relaxed mb-12 max-w-xl"
                        >
                            {heroDescription}
                        </motion.p>

                        {/* CTAs */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="flex flex-col sm:flex-row gap-3"
                        >
                            <Button
                                asChild
                                size="lg"
                                className="h-12 rounded-full pl-5 pr-3 text-base"
                            >
                                <Link href="mailto:contacto@softura.com">
                                    <span className="text-nowrap">Agendar consulta</span>
                                    <ChevronRight className="ml-1 w-4 h-4" />
                                </Link>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                variant="ghost"
                                className="h-12 rounded-full px-5 text-base hover:bg-white/5"
                            >
                                <Link href="/#servicios">
                                    <span className="text-nowrap">Ver todos los servicios</span>
                                </Link>
                            </Button>
                        </motion.div>
                    </div>
                </div>

                {/* Decorative large icon */}
                <motion.div
                    initial={{ opacity: 0, x: 60 }}
                    animate={{ opacity: 0.04, x: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:block pointer-events-none"
                >
                    <HeroIcon className="w-[500px] h-[500px] text-white" />
                </motion.div>
            </section>

            {/* ─── FEATURES GRID ──────────────────────────────────────────── */}
            <section className="relative py-24 px-6 lg:px-12">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6 }}
                        className="mb-16 text-center"
                    >
                        <p
                            className="text-xs uppercase tracking-[0.25em] mb-4"
                            style={{ color: accentColorFrom }}
                        >
                            Capacidades
                        </p>
                        <h2 className="text-3xl md:text-4xl font-light leading-tight tracking-tight">
                            Todo lo que necesitas, en un solo equipo
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5">
                        {features.map((feat, idx) => {
                            const Icon = feat.icon;
                            return (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                                    className="group relative bg-[#0a0a0a] p-8 hover:bg-white/[0.03] transition-colors duration-300"
                                >
                                    <div
                                        className="inline-flex items-center justify-center w-10 h-10 rounded-lg mb-5 border border-white/10"
                                        style={{
                                            background: `linear-gradient(135deg, ${accentColorFrom}18, ${accentColorTo}18)`,
                                        }}
                                    >
                                        <Icon className="w-5 h-5" style={{ color: accentColorFrom }} />
                                    </div>
                                    <h3 className="text-base font-semibold text-white mb-2">
                                        {feat.title}
                                    </h3>
                                    <p className="text-sm text-white/40 leading-relaxed">
                                        {feat.description}
                                    </p>
                                    {/* Hover accent line */}
                                    <div
                                        className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-500"
                                        style={{
                                            background: `linear-gradient(to right, ${accentColorFrom}, transparent)`,
                                        }}
                                    />
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ─── PROCESS STEPS ──────────────────────────────────────────── */}
            <section className="relative py-24 px-6 lg:px-12">
                <div
                    className="absolute inset-0 opacity-10 pointer-events-none"
                    style={{
                        background: `radial-gradient(ellipse 60% 50% at 50% 50%, ${accentColorFrom}33 0%, transparent 70%)`,
                    }}
                />
                <div className="relative max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6 }}
                        className="mb-16"
                    >
                        <p
                            className="text-xs uppercase tracking-[0.25em] mb-4"
                            style={{ color: accentColorFrom }}
                        >
                            Proceso
                        </p>
                        <h2 className="text-3xl md:text-4xl font-light leading-tight tracking-tight max-w-xl">
                            Cómo trabajamos contigo
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {steps.map((step, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="relative"
                            >
                                {/* Connector line */}
                                {idx < steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-6 left-full w-full h-px bg-gradient-to-r from-white/10 to-transparent -translate-y-1/2 z-0" />
                                )}
                                <div className="relative z-10">
                                    <div
                                        className="text-5xl font-bold mb-4 leading-none"
                                        style={{
                                            background: `linear-gradient(135deg, ${accentColorFrom}, ${accentColorTo})`,
                                            WebkitBackgroundClip: "text",
                                            WebkitTextFillColor: "transparent",
                                            backgroundClip: "text",
                                        }}
                                    >
                                        {step.number}
                                    </div>
                                    <h3 className="text-base font-semibold text-white mb-2">
                                        {step.title}
                                    </h3>
                                    <p className="text-sm text-white/40 leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── BENEFITS ───────────────────────────────────────────────── */}
            <section className="relative py-24 px-6 lg:px-12 border-t border-white/5">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-16 items-start">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.6 }}
                        >
                            <p
                                className="text-xs uppercase tracking-[0.25em] mb-4"
                                style={{ color: accentColorFrom }}
                            >
                                Por qué elegirnos
                            </p>
                            <h2 className="text-3xl md:text-4xl font-light leading-tight tracking-tight mb-6">
                                Ingeniería sin sorpresas. Nuestro estándar de calidad.
                            </h2>
                            <p className="text-white/40 leading-relaxed">
                                Cada proyecto es diferente, pero nuestro compromiso es siempre el mismo: transparencia, calidad y resultados medibles desde el primer sprint.
                            </p>
                            <div className="mt-8">
                                <Link
                                    href="mailto:contacto@softura.com"
                                    className="inline-flex items-center gap-2 text-sm hover:gap-3 transition-all"
                                    style={{ color: accentColorFrom }}
                                >
                                    Hablar con un experto <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </motion.div>

                        <div className="space-y-6">
                            {benefits.map((benefit, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                    className="flex gap-4 items-start group"
                                >
                                    <div className="mt-1 flex-shrink-0">
                                        <CheckCircle2
                                            className="w-5 h-5 transition-transform group-hover:scale-110"
                                            style={{ color: accentColorFrom }}
                                        />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-white mb-1">
                                            {benefit.title}
                                        </h3>
                                        <p className="text-sm text-white/40 leading-relaxed">
                                            {benefit.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── CTA ─────────────────────────────────────────────────────── */}
            <section className="py-16 px-6">
                <CallToAction />
            </section>
        </main>
    );
}
