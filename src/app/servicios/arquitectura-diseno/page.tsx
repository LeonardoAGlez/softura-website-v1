"use client";
import { ServicePageTemplate } from "@/components/ui/service-page-template";
import {
    DraftingCompass,
    Network,
    Layers,
    Boxes,
    ArrowUpCircle,
    Lock,
    Server,
    Workflow,
    BarChart2,
    ScanEye,
} from "lucide-react";

export default function ArquitecturaDisenoPage() {
    return (
        <ServicePageTemplate
            category="Fábrica de Software"
            title="Arquitectura que Escala Contigo"
            subtitle="Rápido, escalable y seguro"
            heroDescription="Una mala arquitectura frena el crecimiento, acumula deuda técnica y cuesta 10x más refactorizar después. Nosotros lo hacemos bien desde el principio."
            accentColorFrom="#10b981"
            accentColorTo="#059669"
            icon={DraftingCompass}
            features={[
                {
                    icon: Network,
                    title: "Diseño de microservicios",
                    description:
                        "Domain-Driven Design (DDD), bounded contexts y patrones CQRS/Event Sourcing para sistemas complejos que evolucionan sin fricción.",
                },
                {
                    icon: Layers,
                    title: "Arquitectura en capas",
                    description:
                        "Hexagonal, Clean Architecture o N-tier. Elegimos el patrón correcto para tu caso de uso, no el que está de moda.",
                },
                {
                    icon: Boxes,
                    title: "Cloud-native design",
                    description:
                        "Diseño para AWS, GCP y Azure: contenedores, servicios serverless, bases de datos administradas y alta disponibilidad.",
                },
                {
                    icon: ArrowUpCircle,
                    title: "Escalabilidad horizontal",
                    description:
                        "Stateless services, caché distribuida (Redis, Memcached) y balanceo de carga para soportar picos de tráfico sin sudar.",
                },
                {
                    icon: Lock,
                    title: "Seguridad desde el diseño",
                    description:
                        "Zero-trust networking, mínimo privilegio, secrets management y threat modeling antes de escribir código.",
                },
                {
                    icon: Server,
                    title: "Revisión de arquitectura existente",
                    description:
                        "Auditorías de código y arquitectura para identificar cuellos de botella, vulnerabilidades y deuda técnica acumulada.",
                },
                {
                    icon: Workflow,
                    title: "Event-driven architecture",
                    description:
                        "Kafka, RabbitMQ o SNS/SQS. Sistemas desacoplados que reaccionan a eventos en tiempo real sin interdependencias frágiles.",
                },
                {
                    icon: BarChart2,
                    title: "Capacity planning",
                    description:
                        "Estimamos los recursos necesarios para tus próximos 12–24 meses y diseñamos para crecer sin sobre-aprovisionar.",
                },
                {
                    icon: ScanEye,
                    title: "Observabilidad integrada",
                    description:
                        "Logs estructurados, métricas y trazas distribuidas con OpenTelemetry, Datadog o Grafana desde el primer día.",
                },
            ]}
            steps={[
                {
                    number: "01",
                    title: "Architecture Assessment",
                    description:
                        "Revisamos tu estado actual, identificamos riesgos y oportunidades de mejora con un informe ejecutivo.",
                },
                {
                    number: "02",
                    title: "Diseño & Decisiones ADR",
                    description:
                        "Documentamos cada decisión arquitectónica con sus alternativas, pros y contras en Architecture Decision Records.",
                },
                {
                    number: "03",
                    title: "PoC & Validación",
                    description:
                        "Construimos un prototipo de la arquitectura propuesta para validar hipótesis antes del desarrollo completo.",
                },
                {
                    number: "04",
                    title: "Implementación & Acompañamiento",
                    description:
                        "Nuestros arquitectos acompañan al equipo de desarrollo para asegurar que la implementación respeta el diseño.",
                },
            ]}
            benefits={[
                {
                    title: "ADRs documentados y versionados",
                    description:
                        "Cada decisión de arquitectura queda registrada con su contexto y alternativas. Tu equipo futuro lo agradecerá.",
                },
                {
                    title: "Reducción de deuda técnica",
                    description:
                        "Identificamos y priorizamos el refactoring necesario para que la velocidad de desarrollo no decaiga con el tiempo.",
                },
                {
                    title: "Arquitectos senior certificados",
                    description:
                        "AWS Solutions Architect Pro, Google Cloud Professional y Microsoft Azure Expert en nuestro equipo.",
                },
                {
                    title: "Handoff completo al equipo",
                    description:
                        "Diagramas C4, runbooks y sesiones de transferencia de conocimiento para que tu equipo sea autónomo.",
                },
            ]}
        />
    );
}
