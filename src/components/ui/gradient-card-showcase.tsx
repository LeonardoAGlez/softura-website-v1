"use client";

import React, { useState } from "react";
/**
 * {
    title: "Talento Tech en tu Zona Horaria",
    desc: "Ingenieros de élite que trabajan mientras tú trabajas. Sin barreras de idioma, sin perdidas de tiempo.",
    gradientFrom: "#8390fa",
    gradientTo: "#1d2f6f",
    features: ["Feature 1", "Feature 2", "Feature 3", "Feature 4"],
  },
  {
    title: "White Label Partner / Staff Augmentation",
    desc: "Escalamos la capacidad de tu agencia bajo tu propia marca. Tú vendes, nosotros construimos.",
    gradientFrom: "#aaae8e",
    gradientTo: "#4b543b",
    features: ["Feature A", "Feature B", "Feature C", "Feature D"],
  },
  {
    title: "Transformación Digital a Medida",
    desc: "No solo escribimos código; digitalizamos tus procesos operativos para ahorrarte horas-hombre",
    gradientFrom: "#c47335",
    gradientTo: "#56351e",
    features: ["Item 1", "Item 2", "Item 3", "Item 4"],
  },
  {
    title: "Ecosistemas Conectados",
    desc: "Hacemos que tu CRM, ERP y sistemas viejos hablen el mismo idioma. Adiós a la captura manual de datos.",
    gradientFrom: "#5eb1bf",
    gradientTo: "#042a2b",
    features: ["Aspect 1", "Aspect 2", "Aspect 3", "Aspect 4"],
  },
  {
    title: "Automatización Inteligente",
    desc: "Apps que no se caen en el mejor momento. Arquitectura lista para escalar a millones de usuarios.",
    gradientFrom: "#8e2de2",
    gradientTo: "#30038bff",
    features: ["Point 1", "Point 2", "Point 3", "Point 4"],
  },
 */
const accordionItems = [
  {
    id: 1,
    title: "Nearshoring",
    imageUrl: "/nearshoring-accordion.webp",
  },
  {
    id: 2,
    title: "White Label Partner",
    imageUrl:
      "/white-label-partner-accordion.webp",
  },
  {
    id: 3,
    title: "Transformación Digital",
    imageUrl:
      "/digital-transformation-accordion.webp",
  },
  {
    id: 4,
    title: "Ecosistemas conectados",
    imageUrl:
      "/connected-ecosystems-accordion.webp",
  },
  {
    id: 5,
    title: "Infraestructura",
    imageUrl:
      "/infrastructure-accordion.webp",
  },
];

// --- Accordion Item Component ---
const AccordionItem = ({
  item,
  isActive,
  onMouseEnter,
}: {
  item: { id: number; title: string; imageUrl: string };
  isActive: boolean;
  onMouseEnter: () => void;
}) => {
  return (
    <div
      className={`
        relative h-[450px] rounded-2xl overflow-hidden cursor-pointer
        transition-all duration-700 ease-in-out
        ${isActive ? "w-[400px]" : "w-[120px]"}
      `}
      onMouseEnter={onMouseEnter}
    >
      {/* Background Image - using background instead */}
      <div
        className="w-full h-full transition-all duration-700"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('${item.imageUrl}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      {/* Caption Text */}
      <span
        className={`
          absolute text-white text-sm font-semibold z-20
          transition-all duration-300 ease-in-out
          ${
            isActive
              ? "bottom-6 left-1/2 -translate-x-1/2 rotate-0 text-center px-4 max-w-full"
              : "bottom-32 left-1/2 -translate-x-1/2 rotate-90 origin-center whitespace-nowrap"
          }
        `}
      >
        {item.title}
      </span>
    </div>
  );
};

// --- Main App Component ---
export function LandingAccordionItem() {
  const [activeIndex, setActiveIndex] = useState(4);

  const handleItemHover = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <div className="relative min-h-screen text-[#e6e1d7] overflow-hidden">
      <section className="container mx-auto px-4 py-12 md:py-24">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Left Side: Text Content */}
          <div className="text-center space-y-4">
            <p className="text-xs md:text-sm uppercase tracking-[0.25em] text-amber-200/70">
              Nuestros servicios
            </p>
            <h2 className="text-4xl md:text-5xl font-light leading-tight tracking-tight">
              Soluciones para acelerar tu transformación digital
            </h2>
            <p className="text-lg text-amber-100/75 max-w-3xl mx-auto">
              Integraciones, automatización y consultoría para que tu negocio
              despliegue nuevas capacidades con velocidad y seguridad.
            </p>
          </div>

          {/* Right Side: Image Accordion */}
          <div className="w-full md:w-1/2">
            {/* Changed flex-col to flex-row to keep the layout consistent */}
            <div className="flex flex-row items-center justify-center gap-4 p-4">
              {accordionItems.map((item, index) => (
                <AccordionItem
                  key={item.id}
                  item={item}
                  isActive={index === activeIndex}
                  onMouseEnter={() => handleItemHover(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LandingAccordionItem;
