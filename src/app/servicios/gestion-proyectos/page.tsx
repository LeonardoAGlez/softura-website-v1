"use client";
import { ServicePageTemplate } from "@/components/ui/service-page-template";
import {
    FolderCog,
    BarChart3,
    Calendar,
    Users,
    Target,
    Clock,
    MessageSquare,
    RefreshCw,
    Zap,
    Shield,
} from "lucide-react";

export default function GestionProyectosPage() {
    return (
        <ServicePageTemplate
            category="Nearshoring / Onshoring"
            title="Proyectos que Llegan a la Meta"
            subtitle="Project Managers, metodologías ágiles y más"
            heroDescription="El 70% de los proyectos de software fallan por mala gestión, no por falta de talento técnico. Nuestros PMs certificados aseguran que el tuyo sea la excepción."
            accentColorFrom="#a78bfa"
            accentColorTo="#7c3aed"
            icon={FolderCog}
            features={[
                {
                    icon: Users,
                    title: "PMs certificados PMP & PMI-ACP",
                    description:
                        "Project Managers con experiencia internacional en proyectos de software de $100K a $5M+ y equipos de 5 a 50 personas.",
                },
                {
                    icon: RefreshCw,
                    title: "Scrum & SAFe",
                    description:
                        "Implementamos Scrum, SAFe (Scaled Agile Framework) y Kanban según la escala y naturaleza de tu proyecto.",
                },
                {
                    icon: Calendar,
                    title: "Planificación de releases",
                    description:
                        "Release planning, sprint planning y dependency mapping para que cada entrega sea predecible y comunicada con anticipación.",
                },
                {
                    icon: Target,
                    title: "Gestión de scope",
                    description:
                        "Control riguroso de cambios de alcance con análisis de impacto en tiempo, costo y calidad antes de aprobar cualquier cambio.",
                },
                {
                    icon: BarChart3,
                    title: "Dashboards ejecutivos",
                    description:
                        "Status reports semanales, burndown charts, velocity tracking y roadmaps actualizados para stakeholders en todos los niveles.",
                },
                {
                    icon: MessageSquare,
                    title: "Gestión de stakeholders",
                    description:
                        "Comunicación proactiva con todos los stakeholders: técnicos, negocio y clientes finales. Nadie se queda sin información.",
                },
                {
                    icon: Shield,
                    title: "Gestión de riesgos",
                    description:
                        "Registro de riesgos, planes de mitigación y escalación temprana antes de que un riesgo se convierta en un problema.",
                },
                {
                    icon: Clock,
                    title: "On-time delivery",
                    description:
                        "Track record >85% de entrega en tiempo. Buffer de contingencia integrado en la planificación desde el inicio.",
                },
                {
                    icon: Zap,
                    title: "Herramientas de tu elección",
                    description:
                        "Jira, Linear, Asana, Monday.com, ClickUp o Notion. Nos adaptamos a tus herramientas existentes sin migración.",
                },
            ]}
            steps={[
                {
                    number: "01",
                    title: "Project Charter",
                    description:
                        "Definimos objetivos, alcance, cronograma macro, presupuesto y criterios de éxito con todos los stakeholders.",
                },
                {
                    number: "02",
                    title: "Planificación detallada",
                    description:
                        "Backlog estructurado, estimaciones, dependencias mapeadas y release plan acordado con el equipo.",
                },
                {
                    number: "03",
                    title: "Ejecución & control",
                    description:
                        "Sprints, stand-ups, demos, retrospectivas y control de cambios. Visibilidad continua para todos.",
                },
                {
                    number: "04",
                    title: "Cierre & documentación",
                    description:
                        "Entrega formal, documentación de lecciones aprendidas y handoff completo al equipo de operaciones.",
                },
            ]}
            benefits={[
                {
                    title: "Reducción del 30% en tiempo de entrega",
                    description:
                        "Una gestión ágil efectiva elimina el desperdicio, prioriza lo que importa y acelera el time-to-market.",
                },
                {
                    title: "Presupuesto bajo control",
                    description:
                        "Earned Value Management (EVM) para detectar desviaciones de presupuesto antes de que escalen.",
                },
                {
                    title: "Decisiones basadas en datos",
                    description:
                        "Métricas de velocidad, predictibilidad y calidad para que las decisiones ejecutivas se basen en hechos, no en intuición.",
                },
                {
                    title: "Escalación sin fricción",
                    description:
                        "Protocolos de escalación claros para que los bloqueadores se resuelvan en horas, no en semanas.",
                },
            ]}
        />
    );
}
