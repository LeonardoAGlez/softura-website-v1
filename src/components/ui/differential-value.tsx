"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import NumberFlow from "@number-flow/react";
import Image from "next/image";

interface ValuePropositionItem {
  metric: number;
  label: string;
  description: string;
}

interface DifferentialValueProps {
  title?: string;
  subtitle?: string;
  features?: {
    title: string;
    description: string;
  }[];
  metrics?: ValuePropositionItem[];
}

export default function DifferentialValue({
  title,
  subtitle,
  features,
  metrics,
}: DifferentialValueProps = {}) {
  // Use defaults if not provided
  const finalTitle =
    title ?? "Ingeniería sin sorpresas. Nuestro estándar de calidad.";
  const finalSubtitle = subtitle ?? "";
  const finalFeatures = features ?? [
    {
      title: "Post-despliegue garantizado",
      description:
        "No desaparecemos tras la entrega. Todos nuestros desarrollos a la medida incluyen un periodo de garantía de 60 días para corrección de bugs y estabilización sin costo adicional.",
    },
    {
      title: "Propiedad intelectual 100% tuya",
      description:
        "Desde la primera línea de código, el repositorio es tuyo. Sin letras chiquitas ni 'vendor lock-in'. Además, tendrás acceso total a nuestros tableros de gestión para ver el progreso en tiempo real.",
    },
    {
      title: "Sincronización total",
      description:
        "Nuestros equipos trabajan en tu horario. Olvídate de esperar +12 horas para una respuesta. Ingenieros certificados listos para integrarse a tu flujo de trabajo desde el día 1.",
    },
    {
      title: "Despliegue continuo y automatizado",
      description:
        "Implementamos pipelines de CI/CD para asegurar que cada actualización de tu app o plataforma se pruebe y despliegue automáticamente, reduciendo el error humano y acelerando el 'Time-to-Market'.",
    },
  ];
  const finalMetrics = metrics ?? [
    {
      metric: 24,
      label: "Latency",
      description: "ms",
    },
    {
      metric: 8402,
      label: "Requests / sec",
      description: "handled",
    },
  ];
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById("differential-value");
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return (
    <section
      id="differential-value"
      className="relative min-h-screen text-[#e6e1d7] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center px-4 py-12 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - PNG image */}
          <div className="w-full flex justify-center"
          style={{
                    animation: `slideInRight 0.6s ease-out ${
                      0.6
                    }s both`,
                  }}>
            <Image
              src="/differential-value-illustrations.webp"
              alt="Differential Value Illustration"
              width={500}
              height={500}
              className="max-w-full h-auto rounded-4xl"
              loading="eager"
              style={{ width: "auto", height: "auto" }}
            />
          </div>
          {/* Right side - Text content & Features */}
          <div className="space-y-8">
            {/* Title and subtitle */}
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-light leading-tight tracking-tight">
                {finalTitle}
              </h2>
              <p className="text-lg text-white/70 leading-relaxed max-w-lg">
                {finalSubtitle}
              </p>
            </div>

            {/* Features list */}
            <div className="space-y-4">
              {finalFeatures.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex gap-4 items-start group"
                  style={{
                    animation: `slideInRight 0.6s ease-out ${
                      idx * 0.2 + 0.4
                    }s both`,
                  }}
                >
                  <div className="mt-1 flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-green-400 group-hover:scale-110 transition-transform" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-white/60 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
