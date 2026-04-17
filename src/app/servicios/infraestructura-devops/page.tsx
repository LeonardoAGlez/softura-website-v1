"use client";
import { ServicePageTemplate } from "@/components/ui/service-page-template";
import {
    Infinity,
    Cloud,
    GitBranch,
    Server,
    BarChart3,
    Shield,
    Zap,
    RefreshCw,
    Network,
    Layers,
} from "lucide-react";

export default function InfraestructuraDevopsPage() {
    return (
        <ServicePageTemplate
            category="Nearshoring / Onshoring"
            title="Infraestructura que No te Frena"
            subtitle="CI/CD, nube y monitorización"
            heroDescription="La infraestructura no debería ser un obstáculo para el desarrollo. Automatizamos los procesos de entrega y operaciones para que tu equipo se enfoque en construir producto."
            accentColorFrom="#3b82f6"
            accentColorTo="#2563eb"
            icon={Infinity}
            features={[
                {
                    icon: GitBranch,
                    title: "CI/CD pipelines",
                    description:
                        "GitHub Actions, GitLab CI, Jenkins o CircleCI. Pipelines de build, test y deploy automatizados con calidad gates integrados.",
                },
                {
                    icon: Cloud,
                    title: "Multi-cloud & cloud agnostic",
                    description:
                        "AWS, GCP, Azure y Cloudflare. Diseñamos arquitecturas que evitan el vendor lock-in con Terraform e IaC.",
                },
                {
                    icon: Server,
                    title: "Kubernetes & containerización",
                    description:
                        "Docker, Kubernetes (EKS, GKE, AKS), Helm charts y GitOps con ArgoCD o Flux para deployments declarativos.",
                },
                {
                    icon: Layers,
                    title: "Infrastructure as Code",
                    description:
                        "Terraform, Pulumi y Ansible para infraestructura reproducible, versionada y auditada como si fuera código de aplicación.",
                },
                {
                    icon: BarChart3,
                    title: "Observabilidad completa",
                    description:
                        "Logs (Grafana Loki), métricas (Prometheus/Grafana) y trazas distribuidas (Jaeger, Tempo). Full stack observability.",
                },
                {
                    icon: Shield,
                    title: "DevSecOps",
                    description:
                        "Seguridad integrada en el pipeline: SAST, dependencia scanning, container scanning y secrets detection automáticos.",
                },
                {
                    icon: Zap,
                    title: "Optimización de costos cloud",
                    description:
                        "Rightsizing, Reserved Instances, Spot instances y auto-scaling inteligente para reducir la factura cloud hasta un 40%.",
                },
                {
                    icon: RefreshCw,
                    title: "Disaster Recovery",
                    description:
                        "RTO y RPO definidos, backups automatizados, failover probado y runbooks documentados para cualquier escenario de fallo.",
                },
                {
                    icon: Network,
                    title: "Service Mesh",
                    description:
                        "Istio o Linkerd para zero-trust networking entre microservicios, observabilidad de tráfico y traffic management avanzado.",
                },
            ]}
            steps={[
                {
                    number: "01",
                    title: "DevOps Assessment",
                    description:
                        "Evaluamos tu estado actual de DevOps con el DORA metrics framework e identificamos los cuellos de botella en tu pipeline.",
                },
                {
                    number: "02",
                    title: "Diseño de la plataforma",
                    description:
                        "Arquitectura de la plataforma de entrega: CI/CD, ambientes, networking, security y monitoreo definidos en IaC.",
                },
                {
                    number: "03",
                    title: "Implementación iterativa",
                    description:
                        "Construimos la plataforma en fases, priorizando los cambios de mayor impacto en la velocidad de entrega.",
                },
                {
                    number: "04",
                    title: "Habilitación del equipo",
                    description:
                        "Capacitación y documentación para que tu equipo de desarrollo sea autónomo en la operación de la plataforma.",
                },
            ]}
            benefits={[
                {
                    title: "Deploys diarios sin miedo",
                    description:
                        "De deploy mensual a deploy diario. DORA metrics mejoran en promedio 3x en los primeros 6 meses de colaboración.",
                },
                {
                    title: "Reducción del MTTR",
                    description:
                        "Mean Time to Recovery de horas a minutos con rollbacks automatizados y canary deployments. La resiliencia se automatiza.",
                },
                {
                    title: "Ingenieros DevOps certificados",
                    description:
                        "AWS DevOps Professional, CKA (Kubernetes), HashiCorp Terraform Associate y Datadog APM en nuestro equipo.",
                },
                {
                    title: "On-call con SLA incluido",
                    description:
                        "Rotaciones de guardia 24/7 para incidencias de producción de nivel P1 con tiempo de respuesta en minutos.",
                },
            ]}
        />
    );
}
