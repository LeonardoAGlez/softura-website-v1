// demo.tsx
"use client";

import * as React from "react";
import Link from "next/link";
import MegaMenu from "@/components/ui/mega-menu";
import type { MegaMenuItem } from "@/components/ui/mega-menu";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import {
  Cpu,
  Globe,
  Eye,
  Shield,
  Rocket,
  Box,
  Search,
  Palette,
  BookOpen,
  FileText,
  Newspaper,
  MonitorCog,
  MonitorSmartphone,
  DraftingCompass,
  GitPullRequestArrow,
  Toolbox,
  UserStar,
  UserPlus,
  HeartHandshake,
  ShieldUser,
  FolderCog,
  Infinity,
  ShieldCheck,
} from "lucide-react";

const NAV_ITEMS: MegaMenuItem[] = [
  {
    id: 1,
    label: "Servicios / Soluciones",
    subMenus: [
      {
        title: "Fábrica de software",
        items: [
          {
            label: "Aplicaciones web",
            description: "El servicio más popular",
            icon: MonitorCog,
            href: "/servicios/aplicaciones-web",
          },
          {
            label: "Aplicaciones móviles",
            description: "Nativas, hibridas o integradas",
            icon: MonitorSmartphone,
            href: "/servicios/aplicaciones-moviles",
          },
          {
            label: "Arquitectura & diseño",
            description: "Rápido, escalable y seguro",
            icon: DraftingCompass,
            href: "/servicios/arquitectura-diseno",
          },
          {
            label: "Integraciones & ecosistemas",
            description: "API´s, microservicios y más",
            icon: Globe,
            href: "/servicios/integraciones-ecosistemas",
          },
          {
            label: "QA & testing",
            description: "Calidad, escalabilidad y rendimiento",
            icon: GitPullRequestArrow,
            href: "/servicios/qa-testing",
          },
          {
            label: "Mantenimiento & soporte",
            description: "Evoluciona con confianza",
            icon: Toolbox,
            href: "/servicios/mantenimiento-soporte",
          },
        ],
      },
      {
        title: "Nearshoring / Onshoring",
        items: [
          {
            label: "Equipos dedicados",
            description: "El modelo más rentable y flexible",
            icon: ShieldUser,
            href: "/servicios/equipos-dedicados",
          },
          {
            label: "Staff Augmentation",
            description: "Refuerza tu equipo existente",
            icon: UserPlus,
            href: "/servicios/staff-augmentation",
          },
          {
            label: "Modelos de Colaboración",
            description: "Escala sin comprometer",
            icon: HeartHandshake,
            href: "/servicios/modelos-colaboracion",
          },
          {
            label: "Gestión de proyectos",
            description: "Project Managers, metodologías ágiles y más",
            icon: FolderCog,
            href: "/servicios/gestion-proyectos",
          },
          {
            label: "Infraestructura & DevOps",
            description: "CI/CD, nube y monitorización",
            icon: Infinity,
            href: "/servicios/infraestructura-devops",
          },
          {
            label: "Seguridad & cumplimiento",
            description: "Protege tus datos y aplicaciones",
            icon: ShieldCheck,
            href: "/servicios/seguridad-cumplimiento",
          },
        ],
      },
    ],
  },
  { id: 2, label: "Productos", link: "/productos/bituyu" },
  { id: 3, label: "Casos de éxito", link: "#" },
  { id: 4, label: "Blog", link: "#" },
  { id: 5, label: "Nosotros", link: "#" },
  { id: 6, label: "Contacto", link: "#" },
];

export function NavbarDock() {
  return (
    <div className="fixed top-0 left-0 right-0 w-full bg-black/50 backdrop-blur-md border-b border-white/10 z-50 font-extralight leading-tight tracking-tight">
      <div className="flex h-16 items-center justify-between px-8 gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          {/* Logo */}
          <div className="flex items-center h-8 w-8">
            <img src="/logo.svg" alt="Softura Solutions Logo" />
          </div>
          {/* Company Name */}
          <span className="text-white text-lg">Softura Solutions</span>
        </Link>

        <div className="flex items-center gap-8">
          {/* Navigation Menu */}
          <MegaMenu items={NAV_ITEMS} />

          {/* CTA Button */}
          <InteractiveHoverButton text="Agendar consulta" />
        </div>
      </div>
    </div>
  );
}

export { NAV_ITEMS };
