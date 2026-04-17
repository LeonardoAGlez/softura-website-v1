"use client";
import React from "react";
import type { ComponentProps, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Instagram, Youtube, Facebook, Linkedin } from "lucide-react";

interface FooterLink {
  title: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface FooterSection {
  label: string;
  links: FooterLink[];
}

const footerLinks: FooterSection[] = [
  {
    label: "Servicios",
    links: [
      { title: "Aplicaciones Web", href: "/servicios/aplicaciones-web" },
      { title: "Aplicaciones Móviles", href: "/servicios/aplicaciones-moviles" },
      { title: "Arquitectura & Diseño", href: "/servicios/arquitectura-diseno" },
      { title: "Integraciones & Ecosistemas", href: "/servicios/integraciones-ecosistemas" },
      { title: "QA & Testing", href: "/servicios/qa-testing" },
      { title: "Mantenimiento & Soporte", href: "/servicios/mantenimiento-soporte" },
      { title: "Equipos Dedicados", href: "/servicios/equipos-dedicados" },
      { title: "Staff Augmentation", href: "/servicios/staff-augmentation" },
      { title: "Infraestructura & DevOps", href: "/servicios/infraestructura-devops" },
    ],
  },
  {
    label: "Recursos",
    links: [
      { title: "Blog", href: "#" },
      { title: "Casos de Éxito", href: "#" },
      { title: "Documentación", href: "#" },
      { title: "Centro de Ayuda", href: "#" },
    ],
  },
  {
    label: "Compañía",
    links: [
      { title: "Nosotros", href: "#" },
      { title: "Contacto", href: "#" },
      { title: "Privacidad", href: "#" },
      { title: "Términos", href: "#" },
    ],
  },
  {
    label: "Conecta",
    links: [
      { title: "Facebook", href: "https://www.facebook.com/SofturaSolutions", icon: Facebook },
      { title: "Instagram", href: "https://www.instagram.com/softurasolutionss/", icon: Instagram },
      { title: "YouTube", href: "https://www.youtube.com/@softurasolutions665", icon: Youtube },
      { title: "LinkedIn", href: "https://www.linkedin.com/company/softura-solutions/", icon: Linkedin },
    ],
  },
];

export function Footer() {
  return (
    <footer className="md:rounded-t-6xl relative w-full mx-auto flex flex-col items-center justify-center rounded-t-4xl border-t bg-[radial-gradient(35%_128px_at_50%_0%,theme(backgroundColor.white/8%),transparent)] px-6 py-12 lg:py-16 font-extralight leading-tight tracking-tight">
      <div className="relative z-10 w-full max-w-6xl">
        <div className="bg-foreground/20 absolute top-0 right-1/2 left-1/2 h-px w-1/3 -translate-x-1/2 -translate-y-1/2 rounded-full blur" />

        <div className="grid w-full gap-8 xl:grid-cols-3 xl:gap-8">
          <AnimatedContainer className="space-y-4">
            {/* Logo */}
            <div className="flex items-center h-8 w-8">
              <img src="/logo.svg" alt="Softura Solutions Logo" />
            </div>
            <p className="text-muted-foreground mt-8 text-sm md:mt-0">
              © {new Date().getFullYear()} Softura Solutions S. de R.L. Todos
              los derechos reservados.
            </p>
          </AnimatedContainer>

          <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4 xl:col-span-2 xl:mt-0">
            {footerLinks.map((section, index) => (
              <AnimatedContainer key={section.label} delay={0.1 + index * 0.1}>
                <div className="mb-10 md:mb-0">
                  <h3 className="text-xs font-semibold uppercase tracking-wider">
                    {section.label}
                  </h3>
                  <ul className="text-muted-foreground mt-4 space-y-2 text-sm">
                    {section.links.map((link) => (
                      <li key={link.title}>
                        <a
                          href={link.href}
                          className="hover:text-foreground inline-flex items-center transition-all duration-300"
                        >
                          {link.icon && <link.icon className="me-1 size-4" />}
                          {link.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedContainer>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

type ViewAnimationProps = {
  delay?: number;
  className?: ComponentProps<typeof motion.div>["className"];
  children: ReactNode;
};

function AnimatedContainer({
  className,
  delay = 0.1,
  children,
}: ViewAnimationProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return children;
  }

  return (
    <motion.div
      initial={{ filter: "blur(4px)", translateY: -8, opacity: 0 }}
      whileInView={{ filter: "blur(0px)", translateY: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
