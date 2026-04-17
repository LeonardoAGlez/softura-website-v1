"use client";
import { ServicePageTemplate } from "@/components/ui/service-page-template";
import {
    MonitorSmartphone,
    Apple,
    BotMessageSquare,
    Wifi,
    Bell,
    MapPin,
    ShieldCheck,
    Gauge,
    Layers,
    RefreshCw,
} from "lucide-react";

export default function AplicacionesMovilesPage() {
    return (
        <ServicePageTemplate
            category="Fábrica de Software"
            title="Aplicaciones Móviles que Conquistan"
            subtitle="Nativas, híbridas o integradas"
            heroDescription="Desde una app de consumo hasta una herramienta B2B crítica, construimos experiencias móviles que tus usuarios descargarán, usarán y recomendarán."
            accentColorFrom="#f59e0b"
            accentColorTo="#d97706"
            icon={MonitorSmartphone}
            features={[
                {
                    icon: Apple,
                    title: "iOS & Android nativo",
                    description:
                        "Swift y Kotlin para máximo rendimiento, acceso completo a hardware y experiencias que se sienten naturales en cada plataforma.",
                },
                {
                    icon: Layers,
                    title: "React Native & Flutter",
                    description:
                        "Una sola base de código, dos plataformas. Ideal para reducir costos sin sacrificar calidad ni velocidad.",
                },
                {
                    icon: Wifi,
                    title: "Modo offline-first",
                    description:
                        "Tu app funciona sin conexión y sincroniza automáticamente cuando recupera señal. Cero irritación para el usuario final.",
                },
                {
                    icon: Bell,
                    title: "Push notifications",
                    description:
                        "Notificaciones segmentadas, programadas y basadas en comportamiento con tasas de apertura superiores al 30%.",
                },
                {
                    icon: MapPin,
                    title: "Geolocalización & mapas",
                    description:
                        "Integración con Google Maps, Mapbox y GPS nativo para apps de logística, delivery, field service y más.",
                },
                {
                    icon: ShieldCheck,
                    title: "Seguridad móvil",
                    description:
                        "Biometría, certificate pinning, ofuscación de código y cumplimiento de las políticas de App Store y Play Store.",
                },
                {
                    icon: BotMessageSquare,
                    title: "Integración con IA",
                    description:
                        "Chatbots, reconocimiento de imagen, procesamiento de voz y personalización impulsada por machine learning.",
                },
                {
                    icon: Gauge,
                    title: "Optimización de batería",
                    description:
                        "Background tasks eficientes, uso inteligente del GPS y gestión de memoria para que tu app no consuma el dispositivo.",
                },
                {
                    icon: RefreshCw,
                    title: "OTA Updates",
                    description:
                        "Actualizaciones over-the-air sin pasar por revisión de tienda para correcciones urgentes y A/B testing rápido.",
                },
            ]}
            steps={[
                {
                    number: "01",
                    title: "UX Research & Wireframes",
                    description:
                        "Validamos la propuesta de valor con prototipos de baja fidelidad antes de invertir en desarrollo.",
                },
                {
                    number: "02",
                    title: "Diseño UI & Design System",
                    description:
                        "Creamos interfaces que siguen las guías de Human Interface (Apple) y Material Design (Google).",
                },
                {
                    number: "03",
                    title: "Desarrollo & Testing",
                    description:
                        "Desarrollo iterativo con pruebas en dispositivos reales: iPhone, Samsung, Pixel y más de 50 combinaciones.",
                },
                {
                    number: "04",
                    title: "Store Launch & Soporte",
                    description:
                        "Publicación en App Store y Play Store, ASO básico y monitorización de crashes desde el día del lanzamiento.",
                },
            ]}
            benefits={[
                {
                    title: "Testing en dispositivos reales",
                    description:
                        "No solo simuladores. Probamos en una granja de más de 50 dispositivos físicos iOS y Android.",
                },
                {
                    title: "Revisiones de App Store incluidas",
                    description:
                        "Manejamos el proceso de publicación y cualquier rechazo hasta que tu app esté aprobada.",
                },
                {
                    title: "Analytics de comportamiento",
                    description:
                        "Integración con Firebase, Mixpanel o Amplitude para entender exactamente cómo usan tu app.",
                },
                {
                    title: "Escalabilidad desde el número 0",
                    description:
                        "Arquitectura pensada desde el inicio para soportar 10 o 10 millones de usuarios sin rediseñar.",
                },
            ]}
        />
    );
}
