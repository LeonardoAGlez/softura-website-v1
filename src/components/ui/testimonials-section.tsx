"use client";

import { Testimonial } from "@/components/ui/testimonial-card";
import { GradientHeading } from "@/components/ui/gradient-heading";

const testimonials = [
  {
    name: "Carlos Mendoza",
    role: "Director de Tecnología",
    company: "Grupo Red",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=carlos",
    testimonial:
      "Softura ha transformado completamente nuestra infraestructura digital. Su equipo es profesional y entregó más de lo esperado. Altamente recomendados para cualquier solución SaaS.",
  },
  {
    name: "Patricia Rodríguez",
    role: "Gerente de Sistemas",
    company: "Dentalia",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=patricia",
    testimonial:
      "La calidad de servicio y atención al detalle de Softura es excepcional. Nuestro sistema ahora es mucho más eficiente. Un verdadero partner de confianza.",
  },
  {
    name: "Miguel Torres",
    role: "CEO",
    company: "Universidad del Altiplano",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=miguel",
    testimonial:
      "Implementar soluciones de Softura fue la mejor decisión para nuestra institución. Ha mejorado significativamente la experiencia de nuestros usuarios.",
  },
  {
    name: "Laura Sánchez",
    role: "Product Lead",
    company: "Omnilife",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=laura",
    testimonial:
      "El equipo de Softura es extraordinario. Entregan soluciones innovadoras y están siempre disponibles para apoyar. Excelente inversión en tecnología.",
  },
  {
    name: "Roberto Campos",
    role: "Director de Operaciones",
    company: "IPN",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=roberto",
    testimonial:
      "Softura entiende nuestras necesidades y las traduce en soluciones efectivas. Su compromiso con la calidad es inigualable en la industria.",
  },
  {
    name: "Alejandra López",
    role: "Analista de Sistemas",
    company: "UAT",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=alejandra",
    testimonial:
      "Trabajar con Softura ha sido una experiencia excelente. Son profesionales, puntuales y realmente se preocupan por el éxito de sus clientes.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24">
      <div className="container w-full max-w-7xl px-6 md:px-10 mx-auto">
        <div className="mx-auto mb-16 flex flex-col items-center text-center">
          <p className="text-xs md:text-sm uppercase tracking-[0.25em] text-amber-200/70">
            Lo que dicen nuestros clientes
          </p>
          <h2 className="text-4xl md:text-5xl font-light leading-tight tracking-tight">
            Testimonios de confianza
          </h2>
          <p className="text-lg text-amber-100/75 max-w-3xl mx-auto">
            Empresas líderes confían en Softura para transformar sus operaciones
            digitales
          </p>
        </div>

        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Testimonial key={testimonial.name} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
