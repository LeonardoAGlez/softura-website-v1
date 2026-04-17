"use client";
import { ServicePageTemplate } from "@/components/ui/service-page-template";
import {
    UserPlus,
    Zap,
    Clock,
    Users,
    Target,
    BarChart3,
    GitBranch,
    Code2,
    Brain,
    UserCheck,
} from "lucide-react";

export default function StaffAugmentationPage() {
    return (
        <ServicePageTemplate
            category="Nearshoring / Onshoring"
            title="El Talento que Tu Equipo Necesita"
            subtitle="Refuerza tu equipo existente"
            heroDescription="¿Un sprint crítico que exige más capacidad? ¿Una tecnología que tu equipo no domina? Incorporamos ingenieros senior en días, no en meses, que se integran como si siempre hubieran estado ahí."
            accentColorFrom="#f97316"
            accentColorTo="#ea580c"
            icon={UserPlus}
            features={[
                {
                    icon: Zap,
                    title: "Disponibilidad inmediata",
                    description:
                        "Ingenieros listos para incorporarse en 5-10 días hábiles. Nuestro bench de talento pre-validado elimina los tiempos de reclutamiento.",
                },
                {
                    icon: Code2,
                    title: "Cualquier tecnología",
                    description:
                        "React, Angular, Vue, Node, Python, Java, .NET, Go, Kotlin, Swift, Terraform, Kubernetes y más de 50 stacks disponibles.",
                },
                {
                    icon: Brain,
                    title: "Seniority garantizado",
                    description:
                        "Mid, senior y principal engineers con pruebas técnicas, entrevistas live coding y referencias verificadas.",
                },
                {
                    icon: Users,
                    title: "Integración al equipo",
                    description:
                        "Se incorporan a tu proceso de scrum, usan tus herramientas y reportan a tu tech lead como cualquier miembro del equipo.",
                },
                {
                    icon: Target,
                    title: "Especialistas de nicho",
                    description:
                        "Arquitectos de soluciones, data engineers, ML engineers, security experts y otros perfiles difíciles de encontrar.",
                },
                {
                    icon: Clock,
                    title: "Contratos flexibles",
                    description:
                        "Full-time, part-time o por proyecto. Desde 1 mes hasta contratos anuales. Extensión o reducción con 2 semanas de aviso.",
                },
                {
                    icon: GitBranch,
                    title: "Code review incluido",
                    description:
                        "Nuestros líderes técnicos pueden hacer revisiones periódicas del trabajo entregado para asegurar estándares de calidad.",
                },
                {
                    icon: BarChart3,
                    title: "Reportes de desempeño",
                    description:
                        "Evaluaciones mensuales de productividad y calidad con métricas objetivas. Transparencia total en el desempeño.",
                },
                {
                    icon: UserCheck,
                    title: "Proceso de selección colaborativo",
                    description:
                        "Defines el perfil, nosotros filtramos y tú haces la entrevista final. Control total sobre quién refuerza tu equipo.",
                },
            ]}
            steps={[
                {
                    number: "01",
                    title: "Briefing del perfil",
                    description:
                        "Nos das el perfil técnico y cultural que buscas. Lo más específico posible, lo menos específico si no sabes dónde está el problema.",
                },
                {
                    number: "02",
                    title: "Shortlist en 48h",
                    description:
                        "Presentamos 2-3 candidatos pre-filtrados con prueba técnica y evaluación cultural incluida.",
                },
                {
                    number: "03",
                    title: "Entrevista & selección",
                    description:
                        "Haces una entrevista técnica final y nos dices quién entra. Feedback inmediato sobre el proceso.",
                },
                {
                    number: "04",
                    title: "Day 1 & seguimiento",
                    description:
                        "El ingeniero se incorpora listo para trabajar. Check-in a los 7, 30 y 90 días para asegurar la integración.",
                },
            ]}
            benefits={[
                {
                    title: "Time-to-hire de 5-10 días",
                    description:
                        "Mientras que el proceso de reclutamiento tradicional tarda 45-90 días, nosotros aceleramos el ciclo radicalmente.",
                },
                {
                    title: "Sin costos de selección fallida",
                    description:
                        "Si el candidato no encaja en los primeros 30 días, lo reemplazamos sin cargo adicional.",
                },
                {
                    title: "Talento pre-evaluado",
                    description:
                        "Cada ingeniero en nuestro pool ha pasado por entrevista técnica, live coding y evaluación de soft skills.",
                },
                {
                    title: "Escalable según demanda",
                    description:
                        "Agrega capacidad cuando el proyecto crece y redúcela cuando termina el sprint. Sin compromisos a largo plazo.",
                },
            ]}
        />
    );
}
