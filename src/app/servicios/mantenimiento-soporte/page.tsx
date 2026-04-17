"use client";
import { ServicePageTemplate } from "@/components/ui/service-page-template";
import {
    Toolbox,
    HeadphonesIcon,
    RefreshCw,
    ShieldCheck,
    Gauge,
    Bell,
    GitBranch,
    BarChart3,
    ArrowUpCircle,
    Wrench,
} from "lucide-react";

export default function MantenimientoSoportePage() {
    return (
        <ServicePageTemplate
            category="Fábrica de Software"
            title="Tu Software Siempre en Forma"
            subtitle="Evoluciona con confianza"
            heroDescription="El software no es un proyecto, es un producto vivo. Nuestro equipo de mantenimiento asegura que tu plataforma sea segura, rápida y esté siempre al día."
            accentColorFrom="#8b5cf6"
            accentColorTo="#7c3aed"
            icon={Toolbox}
            features={[
                {
                    icon: HeadphonesIcon,
                    title: "Soporte técnico 24/7",
                    description:
                        "Canales de atención por Slack, email y teléfono con SLAs de respuesta de 1h para incidencias críticas.",
                },
                {
                    icon: ShieldCheck,
                    title: "Parches de seguridad",
                    description:
                        "Aplicación proactiva de patches de seguridad en dependencias, sistema operativo y frameworks antes de que sean CVEs conocidos.",
                },
                {
                    icon: ArrowUpCircle,
                    title: "Actualizaciones de versión",
                    description:
                        "Migramos tu stack a versiones LTS actualizadas de manera planificada y sin interrumpir el servicio.",
                },
                {
                    icon: Gauge,
                    title: "Performance tuning",
                    description:
                        "Análisis periódico de queries lentas, cuellos de botella en APIs y optimización de assets para mantener la velocidad.",
                },
                {
                    icon: Bell,
                    title: "Monitoreo proactivo",
                    description:
                        "Alertas de uptime, error rates y anomalías. Sabremos que algo va mal antes de que tus usuarios lo noten.",
                },
                {
                    icon: RefreshCw,
                    title: "Backups & Disaster Recovery",
                    description:
                        "Backups automatizados, pruebas de restauración periódicas y un plan de DR documentado y actualizado.",
                },
                {
                    icon: GitBranch,
                    title: "Gestión de dependencias",
                    description:
                        "Renovate o Dependabot configurado para mantener las librerías actualizadas con revisión humana antes de mergear.",
                },
                {
                    icon: BarChart3,
                    title: "Reporte mensual de salud",
                    description:
                        "Dashboard de métricas clave: uptime, tiempo de respuesta, errores y deuda técnica con tendencias mes a mes.",
                },
                {
                    icon: Wrench,
                    title: "Evolución continua",
                    description:
                        "Desarrollo de nuevas funcionalidades bajo un retainer mensual con capacidad garantizada y planning ágil.",
                },
            ]}
            steps={[
                {
                    number: "01",
                    title: "Onboarding & Auditoría",
                    description:
                        "Revisamos el estado actual del sistema, accesos, documentación y establecemos la línea base de métricas.",
                },
                {
                    number: "02",
                    title: "Configuración de monitoreo",
                    description:
                        "Instalamos y configuramos las herramientas de observabilidad y las alertas según los SLAs acordados.",
                },
                {
                    number: "03",
                    title: "Ciclo de mantenimiento mensual",
                    description:
                        "Updates de seguridad, revisión de performance, corrección de bugs y reporte ejecutivo cada ciclo.",
                },
                {
                    number: "04",
                    title: "Evolución planificada",
                    description:
                        "Roadmap trimestral de mejoras, nuevas funcionalidades y reducción de deuda técnica priorizado contigo.",
                },
            ]}
            benefits={[
                {
                    title: "SLA de uptime del 99.9%",
                    description:
                        "Comprometemos disponibilidad con penalidades contractuales si no cumplimos. No solo son buenas palabras.",
                },
                {
                    title: "Tiempo de respuesta garantizado",
                    description:
                        "P1 (crítico): 1h. P2 (alto): 4h. P3 (medio): 8h. P4 (bajo): 48h. Con escalación automática.",
                },
                {
                    title: "Equipo que conoce tu código",
                    description:
                        "El mismo equipo que desarrolló tu plataforma es el que la mantiene. Sin curva de aprendizaje costosa.",
                },
                {
                    title: "Retainer flexible",
                    description:
                        "Paquetes de horas mensuales ajustables según tus necesidades. Escala hacia arriba o abajo sin penalidades.",
                },
            ]}
        />
    );
}
