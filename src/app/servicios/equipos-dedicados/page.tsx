"use client";
import { ServicePageTemplate } from "@/components/ui/service-page-template";
import {
    ShieldUser,
    Users,
    Target,
    Zap,
    Clock,
    BarChart3,
    Handshake,
    UserCheck,
    Globe,
    Layers,
} from "lucide-react";

export default function EquiposDedicadosPage() {
    return (
        <ServicePageTemplate
            category="Nearshoring / Onshoring"
            title="Tu Propia Fuerza de Desarrollo"
            subtitle="El modelo más rentable y flexible"
            heroDescription="Un equipo de ingenieros de élite que trabaja exclusivamente para ti, en tu zona horaria, con tu cultura y bajo tu liderazgo. La agilidad de una startup con la potencia de una firma global."
            accentColorFrom="#ec4899"
            accentColorTo="#db2777"
            icon={ShieldUser}
            features={[
                {
                    icon: Users,
                    title: "Equipo completo o por rol",
                    description:
                        "Frontend, backend, mobile, DevOps, QA, diseño UX y gestión de proyectos. Elige los roles que necesitas, no los que no necesitas.",
                },
                {
                    icon: Target,
                    title: "Exclusividad garantizada",
                    description:
                        "El equipo trabaja 100% para ti durante el contrato. Sin proyectos paralelos que diluyan la atención o el contexto.",
                },
                {
                    icon: Clock,
                    title: "Zona horaria compatible",
                    description:
                        "Ingenieros en México, Colombia y Argentina. Misma franja horaria o máximo 3h de diferencia con tu equipo.",
                },
                {
                    icon: Globe,
                    title: "Inglés y español nativos",
                    description:
                        "Equipos bilingües preparados para comunicarse con stakeholders internacionales sin barrera de idioma.",
                },
                {
                    icon: Zap,
                    title: "Onboarding en 2 semanas",
                    description:
                        "Tu equipo dedicado está operativo en 14 días. Ningún otro modelo de contratación tiene este tiempo de arranque.",
                },
                {
                    icon: UserCheck,
                    title: "Selección a tu medida",
                    description:
                        "Participas en el proceso de selección. Entrevistas técnicas y culturales antes de cualquier incorporación.",
                },
                {
                    icon: BarChart3,
                    title: "Reportes de productividad",
                    description:
                        "Métricas de velocidad (story points/sprint), calidad de código y satisfacción del equipo con visibilidad total.",
                },
                {
                    icon: Handshake,
                    title: "Integración con tu proceso",
                    description:
                        "Nos adaptamos a tu Jira, Slack, GitHub y metodología. No tienes que cambiar nada de tu forma de trabajar.",
                },
                {
                    icon: Layers,
                    title: "Escalado sin fricción",
                    description:
                        "Agrega o reduce miembros al equipo con 30 días de aviso. Ningún headache de RRHH ni procesos de contratación.",
                },
            ]}
            steps={[
                {
                    number: "01",
                    title: "Definición del perfil",
                    description:
                        "Entendemos tu stack, metodología, cultura y el tipo de proyecto para armar el equipo ideal.",
                },
                {
                    number: "02",
                    title: "Selección & entrevistas",
                    description:
                        "Presentamos candidatos pre-filtrados. Tú entrevistas y decides quién entra al equipo.",
                },
                {
                    number: "03",
                    title: "Onboarding & setup",
                    description:
                        "Accesos, herramientas, contexto del proyecto y reunión de kickoff con el equipo en 2 semanas.",
                },
                {
                    number: "04",
                    title: "Operación & optimización",
                    description:
                        "Reviews mensuales de rendimiento y cultura. Ajustamos el equipo según las necesidades del proyecto.",
                },
            ]}
            benefits={[
                {
                    title: "Ahorro del 40-60% vs contratación local",
                    description:
                        "Talento de primer nivel latinoamericano a una fracción del costo de contratar en EEUU, Canadá o Europa.",
                },
                {
                    title: "Sin costos ocultos de RRHH",
                    description:
                        "Prestaciones, impuestos, equipos y espacio de trabajo corren por nuestra cuenta. Tú pagas una sola factura.",
                },
                {
                    title: "Reemplazo garantizado en <15 días",
                    description:
                        "Si un miembro del equipo se va, lo reemplazamos con alguien de igual o mayor nivel en menos de dos semanas.",
                },
                {
                    title: "NDA y acuerdo de confidencialidad",
                    description:
                        "Todos los contratos incluyen cláusulas robustas de IP, confidencialidad y no competencia. Tu código es tuyo.",
                },
            ]}
        />
    );
}
