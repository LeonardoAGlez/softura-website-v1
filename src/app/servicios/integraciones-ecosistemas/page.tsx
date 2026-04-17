"use client";
import { ServicePageTemplate } from "@/components/ui/service-page-template";
import {
    Globe,
    Webhook,
    Plug,
    RefreshCw,
    ShieldCheck,
    BarChart3,
    Code2,
    Workflow,
    Network,
    Zap,
} from "lucide-react";

export default function IntegracionesEcosistemasPage() {
    return (
        <ServicePageTemplate
            category="Fábrica de Software"
            title="Ecosistemas Digitales Conectados"
            subtitle="APIs, microservicios y más"
            heroDescription="Tu CRM, ERP, e-commerce y herramientas internas hablando el mismo idioma. Adiós a la captura manual de datos y los silos de información."
            accentColorFrom="#06b6d4"
            accentColorTo="#0891b2"
            icon={Globe}
            features={[
                {
                    icon: Webhook,
                    title: "Desarrollo de APIs REST & GraphQL",
                    description:
                        "APIs bien documentadas, versionadas y con rate limiting. OpenAPI/Swagger incluido para facilitar integraciones de terceros.",
                },
                {
                    icon: Plug,
                    title: "Integraciones ERP & CRM",
                    description:
                        "SAP, Salesforce, HubSpot, Odoo, Dynamics 365 y más de 100 conectores pre-construidos disponibles en nuestro catálogo.",
                },
                {
                    icon: Network,
                    title: "Arquitectura de microservicios",
                    description:
                        "Descompón tu monolito en servicios independientes que pueden desplegarse, escalarse y actualizarse por separado.",
                },
                {
                    icon: RefreshCw,
                    title: "Sincronización en tiempo real",
                    description:
                        "WebSockets, Server-Sent Events y webhooks para mantener tus sistemas sincronizados al milisegundo.",
                },
                {
                    icon: Workflow,
                    title: "ETL & Data Pipelines",
                    description:
                        "Extrae, transforma y carga datos entre sistemas heterogéneos con pipelines robustos y tolerantes a fallos.",
                },
                {
                    icon: ShieldCheck,
                    title: "API Security Gateway",
                    description:
                        "OAuth 2.0, JWT, API keys, throttling y WAF integrado. Tus APIs seguras sin convertirlo en el cuello de botella.",
                },
                {
                    icon: Code2,
                    title: "SDKs y librerías cliente",
                    description:
                        "Generamos SDKs en JavaScript, Python, PHP y Java para que tus clientes integren tu API en minutos.",
                },
                {
                    icon: BarChart3,
                    title: "API Analytics & Monitoring",
                    description:
                        "Métricas de uso, latencia, error rates y alertas en tiempo real con dashboards pre-configurados.",
                },
                {
                    icon: Zap,
                    title: "Automatización de workflows",
                    description:
                        "Zapier, Make (Integromat) y n8n para automatizar procesos sin código. O custom si necesitas más control.",
                },
            ]}
            steps={[
                {
                    number: "01",
                    title: "Mapeo de sistemas",
                    description:
                        "Inventariamos todos tus sistemas actuales, identificamos los flujos de datos y los puntos de integración prioritarios.",
                },
                {
                    number: "02",
                    title: "Diseño de la arquitectura de integración",
                    description:
                        "Definimos el patrón de integración correcto: point-to-point, hub-and-spoke, o event bus.",
                },
                {
                    number: "03",
                    title: "Desarrollo & pruebas de contrato",
                    description:
                        "Construimos las integraciones con contract testing (Pact) para garantizar compatibilidad entre servicios.",
                },
                {
                    number: "04",
                    title: "Monitoreo & mantenimiento",
                    description:
                        "Alertas proactivas ante fallos de integración y soporte para evolución de APIs sin romper contratos.",
                },
            ]}
            benefits={[
                {
                    title: "Eliminación de silos de datos",
                    description:
                        "Tus equipos de ventas, operaciones y finanzas trabajando con la misma información en tiempo real.",
                },
                {
                    title: "Documentación API automática",
                    description:
                        "Generamos documentación viva con Swagger/OpenAPI que siempre está actualizada y es interactiva.",
                },
                {
                    title: "Testing de contratos incluido",
                    description:
                        "Consumer-driven contract tests para que actualizaciones de APIs nunca rompan a los consumidores.",
                },
                {
                    title: "SLA de disponibilidad del 99.9%",
                    description:
                        "Diseñamos con circuit breakers y fallbacks para que un sistema caído no cascadee al resto.",
                },
            ]}
        />
    );
}
