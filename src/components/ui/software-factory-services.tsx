"use client";
import React from "react";
import { StickyScroll } from "@/components/ui/sticky-scroll-reveal";
import {
  MonitorCog,
  MonitorSmartphone,
  DraftingCompass,
  Globe,
  GitPullRequestArrow,
  Toolbox,
  type LucideIcon,
} from "lucide-react";

interface ServiceContent {
  label: string;
  description: string;
  icon: LucideIcon;
  details: string;
}

const services: ServiceContent[] = [
  {
    label: "Aplicaciones web",
    description: "El servicio más popular",
    icon: MonitorCog,
    details:
      "Desarrollamos aplicaciones web modernas y escalables utilizando las últimas tecnologías. Desde landing pages hasta plataformas empresariales complejas, creamos soluciones que impulsan tu negocio con interfaces intuitivas y arquitecturas robustas.",
  },
  {
    label: "Aplicaciones móviles",
    description: "Nativas, híbridas o integradas",
    icon: MonitorSmartphone,
    details:
      "Creamos experiencias móviles excepcionales para iOS y Android. Ya sea nativa, híbrida o progresiva (PWA), desarrollamos aplicaciones que tus usuarios amarán usar, con rendimiento óptimo y diseño adaptativo.",
  },
  {
    label: "Arquitectura & diseño",
    description: "Rápido, escalable y seguro",
    icon: DraftingCompass,
    details:
      "Diseñamos arquitecturas de software sólidas que soportan el crecimiento de tu negocio. Aplicamos patrones de diseño probados, microservicios, cloud-native solutions y best practices para garantizar escalabilidad, seguridad y mantenibilidad.",
  },
  {
    label: "Integraciones & ecosistemas",
    description: "API's, microservicios y más",
    icon: Globe,
    details:
      "Conectamos tus sistemas y plataformas existentes para crear un ecosistema digital cohesivo. Desarrollamos APIs RESTful, GraphQL, integraciones con terceros y microservicios que permiten que tu infraestructura tecnológica trabaje en armonía.",
  },
  {
    label: "QA & testing",
    description: "Calidad, escalabilidad y rendimiento",
    icon: GitPullRequestArrow,
    details:
      "Garantizamos la calidad de tu software con testing exhaustivo: pruebas unitarias, de integración, E2E y de rendimiento. Implementamos CI/CD pipelines y automatización para detectar y resolver problemas antes de que lleguen a producción.",
  },
  {
    label: "Mantenimiento & soporte",
    description: "Evoluciona con confianza",
    icon: Toolbox,
    details:
      "No te dejamos solo después del lanzamiento. Ofrecemos mantenimiento continuo, actualizaciones de seguridad, optimización de rendimiento y soporte técnico para que tu software evolucione con las necesidades de tu negocio.",
  },
];

