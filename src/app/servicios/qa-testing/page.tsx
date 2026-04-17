"use client";
import { ServicePageTemplate } from "@/components/ui/service-page-template";
import {
    GitPullRequestArrow,
    Bug,
    Cpu,
    Gauge,
    ShieldAlert,
    TestTube2,
    BarChart3,
    Workflow,
    RefreshCw,
    Eye,
} from "lucide-react";

export default function QaTestingPage() {
    return (
        <ServicePageTemplate
            category="Fábrica de Software"
            title="Calidad que No Negocias"
            subtitle="Calidad, escalabilidad y rendimiento"
            heroDescription="Un bug en producción cuesta hasta 100x más que uno detectado en desarrollo. Nuestro equipo de QA encuentra los problemas antes de que tus usuarios los encuentren."
            accentColorFrom="#f43f5e"
            accentColorTo="#e11d48"
            icon={GitPullRequestArrow}
            features={[
                {
                    icon: TestTube2,
                    title: "Testing automatizado",
                    description:
                        "Unit tests, integration tests y E2E con Jest, Playwright, Cypress y Selenium. Cobertura >80% garantizada.",
                },
                {
                    icon: Bug,
                    title: "Testing exploratorio",
                    description:
                        "QA engineers con mentalidad de hacker buscando edge cases que las pruebas automatizadas no detectan.",
                },
                {
                    icon: Gauge,
                    title: "Performance testing",
                    description:
                        "Load, stress y spike testing con k6, JMeter y Locust. Identificamos el breaking point antes de que llegue a producción.",
                },
                {
                    icon: ShieldAlert,
                    title: "Security testing",
                    description:
                        "SAST, DAST, penetration testing y análisis de vulnerabilidades con OWASP ZAP y Burp Suite.",
                },
                {
                    icon: Cpu,
                    title: "Testing de APIs",
                    description:
                        "Validación de contratos, esquemas y comportamientos con Postman, Insomnia y Pact. Cada endpoint documentado y probado.",
                },
                {
                    icon: Eye,
                    title: "Visual regression testing",
                    description:
                        "Detectamos cambios visuales no deseados en UI con Chromatic, Percy o Playwright screenshots automatizados.",
                },
                {
                    icon: Workflow,
                    title: "CI/CD Quality Gates",
                    description:
                        "Integración de las pruebas en tu pipeline para bloquear merges que rompan la calidad del código.",
                },
                {
                    icon: BarChart3,
                    title: "Reportes de cobertura",
                    description:
                        "Métricas de cobertura, deuda de pruebas y tendencias históricas visibles en dashboards para el equipo y stakeholders.",
                },
                {
                    icon: RefreshCw,
                    title: "Test-Driven Development",
                    description:
                        "Podemos acompañar a tu equipo en la adopción de TDD y BDD con Cucumber para un desarrollo más predecible.",
                },
            ]}
            steps={[
                {
                    number: "01",
                    title: "Test Strategy",
                    description:
                        "Definimos la pirámide de testing óptima para tu proyecto: qué automatizar, qué explorar y con qué herramientas.",
                },
                {
                    number: "02",
                    title: "Test Plan & Casos de prueba",
                    description:
                        "Documentamos los escenarios críticos de negocio y los casos de borde que deben cubrirse obligatoriamente.",
                },
                {
                    number: "03",
                    title: "Ejecución & Automatización",
                    description:
                        "Corremos las pruebas manualmente en la primera iteración y automatizamos todo lo que se repite sprint a sprint.",
                },
                {
                    number: "04",
                    title: "Reporte & Ciclo de mejora",
                    description:
                        "Informe detallado de bugs, severidad, reproducción y métricas de calidad actualizadas tras cada sprint.",
                },
            ]}
            benefits={[
                {
                    title: "Reducción de bugs en producción en >70%",
                    description:
                        "Clientes que integran QA desde el inicio del proyecto reportan hasta 70% menos incidentes post-lanzamiento.",
                },
                {
                    title: "Equipo QA embebido en los sprints",
                    description:
                        "Nuestros QA engineers participan en el sprint planning y refinement, no solo al final del ciclo.",
                },
                {
                    title: "Informe ejecutivo por sprint",
                    description:
                        "Resumen de calidad, tendencias y riesgos para que el CTO y el Product Owner tomen decisiones informadas.",
                },
                {
                    title: "Certificaciones y estándares",
                    description:
                        "Equipo con certificaciones ISTQB y experiencia en proyectos que requieren cumplimiento ISO 25010.",
                },
            ]}
        />
    );
}
