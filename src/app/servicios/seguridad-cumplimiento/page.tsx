"use client";
import { ServicePageTemplate } from "@/components/ui/service-page-template";
import {
    ShieldCheck,
    Lock,
    Eye,
    FileText,
    AlertTriangle,
    Server,
    Key,
    RefreshCw,
    BarChart3,
    Globe,
} from "lucide-react";

export default function SeguridadCumplimientoPage() {
    return (
        <ServicePageTemplate
            category="Nearshoring / Onshoring"
            title="Tu Negocio Protegido por Diseño"
            subtitle="Protege tus datos y aplicaciones"
            heroDescription="El costo promedio de una brecha de seguridad es $4.45 millones de dólares. Invertir en seguridad no es un gasto, es la póliza de seguro más rentable que existe para tu negocio digital."
            accentColorFrom="#ef4444"
            accentColorTo="#dc2626"
            icon={ShieldCheck}
            features={[
                {
                    icon: Eye,
                    title: "Pentesting & Red Team",
                    description:
                        "Simulamos ataques reales contra tu infraestructura y aplicaciones para encontrar vulnerabilidades antes que los atacantes.",
                },
                {
                    icon: Lock,
                    title: "Application Security (AppSec)",
                    description:
                        "Code review de seguridad, análisis estático (SAST), dinámico (DAST) y auditoría manual de lógica de negocio.",
                },
                {
                    icon: FileText,
                    title: "Cumplimiento normativo",
                    description:
                        "GDPR, HIPAA, PCI DSS, SOC 2, ISO 27001 y NOM 151. Preparamos tu organización para auditorías y certificaciones.",
                },
                {
                    icon: AlertTriangle,
                    title: "Threat Modeling",
                    description:
                        "STRIDE, PASTA y LINDDUN para identificar amenazas desde la fase de diseño y construir contramedidas desde el inicio.",
                },
                {
                    icon: Server,
                    title: "Cloud Security",
                    description:
                        "CIS Benchmarks, AWS Security Hub, GCP Security Command Center y Azure Security Center. Postura de seguridad cloud al día.",
                },
                {
                    icon: Key,
                    title: "Identity & Access Management",
                    description:
                        "Zero-trust IAM, MFA, SSO (Okta, Entra ID), gestión de secretos con HashiCorp Vault y rotación automática de credenciales.",
                },
                {
                    icon: RefreshCw,
                    title: "Incident Response",
                    description:
                        "Plan de respuesta a incidentes documentado, simulacros de breach y equipo de respuesta 24/7 disponible si lo necesitas.",
                },
                {
                    icon: BarChart3,
                    title: "Security Dashboard",
                    description:
                        "Postura de seguridad en tiempo real con CVSS scoring, patch status y compliance matrix visibles para el equipo ejecutivo.",
                },
                {
                    icon: Globe,
                    title: "Training de seguridad",
                    description:
                        "Phishing simulations, secure coding training y awareness programs para que todo el equipo sea la primera línea de defensa.",
                },
            ]}
            steps={[
                {
                    number: "01",
                    title: "Security Assessment",
                    description:
                        "Evaluación integral de tu superficie de ataque: aplicaciones, infraestructura, personas y procesos.",
                },
                {
                    number: "02",
                    title: "Threat Modeling & Roadmap",
                    description:
                        "Priorizamos vulnerabilidades por riesgo de negocio y construimos un roadmap de seguridad pragmático.",
                },
                {
                    number: "03",
                    title: "Remediación & Hardening",
                    description:
                        "Implementamos las contramedidas priorizadas y verificamos su efectividad con re-testing automatizado.",
                },
                {
                    number: "04",
                    title: "Monitoreo continuo",
                    description:
                        "SIEM, alertas en tiempo real y revisiones periódicas de postura de seguridad para mantener el nivel alcanzado.",
                },
            ]}
            benefits={[
                {
                    title: "Reporte ejecutivo de vulnerabilidades",
                    description:
                        "Informe técnico + resumen ejecutivo de cada auditoría con severidad, impacto y pasos de remediación priorizados.",
                },
                {
                    title: "Re-test incluido",
                    description:
                        "Verificamos que las remediaciones son efectivas con un re-test 30 días después sin costo adicional.",
                },
                {
                    title: "Certificaciones del equipo",
                    description:
                        "OSCP, CISSP, CEH y AWS Security Specialty. Experiencia en proyectos financieros, salud y gobierno.",
                },
                {
                    title: "Acompañamiento en auditorías",
                    description:
                        "Te acompañamos ante auditorías de clientes, reguladores y certificadoras. No enfrentas el proceso solo.",
                },
            ]}
        />
    );
}
