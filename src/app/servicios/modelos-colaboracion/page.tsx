"use client";
import { ServicePageTemplate } from "@/components/ui/service-page-template";
import {
    HeartHandshake,
    Layers,
    BarChart3,
    RefreshCw,
    Target,
    Clock,
    Users,
    GitBranch,
    Zap,
    Shield,
} from "lucide-react";

export default function ModelosColaboracionPage() {
    return (
        <ServicePageTemplate
            category="Nearshoring / Onshoring"
            title="Colaboración que se Adapta a Ti"
            subtitle="Escala sin comprometer"
            heroDescription="No hay un solo modelo de colaboración que funcione para todos. Ofrecemos estructuras flexibles que escalan con tu negocio y se ajustan a medida que evolucionan tus necesidades."
            accentColorFrom="#14b8a6"
            accentColorTo="#0d9488"
            icon={HeartHandshake}
            features={[
                {
                    icon: Target,
                    title: "Proyecto de precio fijo",
                    description:
                        "Scope, costo y plazo definidos. Ideal para proyectos bien delimitados donde la predictibilidad es prioritaria.",
                },
                {
                    icon: Clock,
                    title: "Time & Materials",
                    description:
                        "Pagas por las horas trabajadas con visibilidad completa. Máxima flexibilidad para proyectos con requerimientos cambiantes.",
                },
                {
                    icon: Users,
                    title: "Equipo dedicado (BOT)",
                    description:
                        "Build-Operate-Transfer: construimos y operamos el equipo y luego te lo transferimos con todo el conocimiento.",
                },
                {
                    icon: Layers,
                    title: "Retainer mensual",
                    description:
                        "Capacidad garantizada mes a mes para mantenimiento, soporte y evolución continua de tu plataforma.",
                },
                {
                    icon: GitBranch,
                    title: "Scrum o Kanban",
                    description:
                        "Nos adaptamos a la metodología que ya usa tu equipo o te ayudamos a implementar la que mejor se ajuste a tu contexto.",
                },
                {
                    icon: BarChart3,
                    title: "OKR-driven delivery",
                    description:
                        "Conectamos las entregas de software con los objetivos de negocio usando OKRs para que cada sprint genere valor medible.",
                },
                {
                    icon: Zap,
                    title: "Entrega acelerada",
                    description:
                        "Shape Up, Dual-track Agile y otras metodologías de alta velocidad disponibles para startups en modo de crecimiento.",
                },
                {
                    icon: Shield,
                    title: "SLAs contractuales",
                    description:
                        "Compromisos de disponibilidad, tiempo de respuesta y calidad con penalidades económicas reales si no los cumplimos.",
                },
                {
                    icon: RefreshCw,
                    title: "Revisión y ajuste trimestral",
                    description:
                        "Cada 3 meses revisamos el modelo de colaboración y ajustamos la estructura si tu negocio ha cambiado.",
                },
            ]}
            steps={[
                {
                    number: "01",
                    title: "Discovery del negocio",
                    description:
                        "Entendemos tus objetivos de negocio, presupuesto, plazos y cultura de trabajo para recomendar el modelo correcto.",
                },
                {
                    number: "02",
                    title: "Propuesta de modelo",
                    description:
                        "Presentamos 2-3 opciones de colaboración con sus pros, contras, inversión y velocidad de arranque.",
                },
                {
                    number: "03",
                    title: "Acuerdo & setup",
                    description:
                        "Firmamos el contrato, configuramos herramientas y establecemos el ritmo de trabajo y los canales de comunicación.",
                },
                {
                    number: "04",
                    title: "Ejecución & mejora continua",
                    description:
                        "Operamos bajo el modelo acordado con retrospectivas periódicas para optimizar la colaboración continuamente.",
                },
            ]}
            benefits={[
                {
                    title: "Sin compromisos a largo plazo forzados",
                    description:
                        "Contratos de 3, 6 o 12 meses con opción de renovación. Nunca te encadenamos a un modelo si no está funcionando.",
                },
                {
                    title: "Transparencia financiera total",
                    description:
                        "Facturación detallada por rol, horas y entregables. Sabes exactamente en qué se invierte cada dólar.",
                },
                {
                    title: "Gestor de cuenta dedicado",
                    description:
                        "Un Customer Success Manager que conoce tu negocio y sirve de punto de escalación ante cualquier fricción.",
                },
                {
                    title: "Modelo BOT incluido",
                    description:
                        "Si quieres internalizar el equipo eventualmente, nuestro modelo BOT facilita la transición ordenada y sin pérdida de conocimiento.",
                },
            ]}
        />
    );
}
