"use client";
import { ServicePageTemplate } from "@/components/ui/service-page-template";
import {
    MonitorCog,
    Globe,
    Cpu,
    Layers,
    Smartphone,
    Shield,
    Zap,
    Code2,
    GitBranch,
    Database,
    PackageCheck,
    BarChart3,
} from "lucide-react";

export default function AplicacionesWebPage() {
    return (
        <ServicePageTemplate
            category="Fábrica de Software"
            title="Aplicaciones Web a la Medida"
            subtitle="El servicio más popular"
            heroDescription="Construimos plataformas web de alto rendimiento: desde portales empresariales hasta SaaS complejos. Tu visión, nuestro código, resultados reales."
            accentColorFrom="#6366f1"
            accentColorTo="#4338ca"
            icon={MonitorCog}
            features={[
                {
                    icon: Code2,
                    title: "Frontend moderno",
                    description:
                        "React, Next.js, Vue o Angular. Interfaces fluidas y accesibles que deleitan a tus usuarios.",
                },
                {
                    icon: Database,
                    title: "Backend robusto",
                    description:
                        "APIs REST y GraphQL con Node.js, Python, Java o .NET. Arquitecturas que escalan sin límites.",
                },
                {
                    icon: Globe,
                    title: "Aplicaciones SaaS",
                    description:
                        "Multi-tenant, gestión de suscripciones, onboarding automatizado y paneles de control listos para el mercado.",
                },
                {
                    icon: Layers,
                    title: "Arquitectura en capas",
                    description:
                        "Separación clara entre presentación, lógica de negocio y datos. Código mantenible y extensible a futuro.",
                },
                {
                    icon: Zap,
                    title: "Performance first",
                    description:
                        "Core Web Vitals optimizados, lazy loading, caché inteligente y CDN global para tiempos de carga <1s.",
                },
                {
                    icon: Shield,
                    title: "Seguridad integrada",
                    description:
                        "OWASP Top 10, autenticación SSO/OAuth2, encriptación en tránsito y reposo desde el primer commit.",
                },
                {
                    icon: Smartphone,
                    title: "Diseño responsivo",
                    description:
                        "Una sola base de código que funciona perfecto en desktop, tablet y móvil sin comprometer la UX.",
                },
                {
                    icon: GitBranch,
                    title: "CI/CD integrado",
                    description:
                        "Pipelines automatizados con GitHub Actions, GitLab CI o Bitbucket. Deploy en minutos, no en horas.",
                },
                {
                    icon: BarChart3,
                    title: "Analytics & monitorización",
                    description:
                        "Dashboards de métricas en tiempo real, alertas de errores y trazas distribuidas desde el día 1.",
                },
            ]}
            steps={[
                {
                    number: "01",
                    title: "Discovery & Requisitos",
                    description:
                        "Analizamos tu negocio, usuarios y competencia para definir el alcance exacto del proyecto.",
                },
                {
                    number: "02",
                    title: "Diseño & Prototipado",
                    description:
                        "UX/UI en Figma con feedback iterativo antes de escribir una sola línea de código.",
                },
                {
                    number: "03",
                    title: "Desarrollo Ágil",
                    description:
                        "Sprints de 2 semanas con demos, retrospectivas y entrega continua de valor.",
                },
                {
                    number: "04",
                    title: "QA, Despliegue & Soporte",
                    description:
                        "Testing automatizado, despliegue a producción y 60 días de garantía post-lanzamiento.",
                },
            ]}
            benefits={[
                {
                    title: "Propiedad intelectual 100% tuya",
                    description:
                        "Desde la primera línea, el repositorio es tuyo. Sin vendor lock-in ni licencias ocultas.",
                },
                {
                    title: "Equipo en tu zona horaria",
                    description:
                        "Ingenieros que trabajan mientras tú trabajas. Respuesta en menos de 4 horas durante jornada laboral.",
                },
                {
                    title: "Garantía post-despliegue de 60 días",
                    description:
                        "Corrección de bugs sin costo adicional durante los primeros 60 días tras el lanzamiento.",
                },
                {
                    title: "Visibilidad total del proyecto",
                    description:
                        "Acceso a nuestros tableros de Jira/Linear en tiempo real. Sabes exactamente en qué se trabaja cada día.",
                },
            ]}
        />
    );
}
