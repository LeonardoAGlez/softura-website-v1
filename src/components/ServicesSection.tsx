"use client";

import { motion } from "framer-motion";
import { BarChart3, Zap, Shield, Brain, Settings, Lock } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "Soluciones con IA",
    description:
      "Automatización inteligente y análisis predictivo para optimizar procesos empresariales.",
  },
  {
    icon: Settings,
    title: "Automatización RPA",
    description:
      "Implementamos soluciones de automatización robótica para reducir costos operacionales.",
  },
  {
    icon: BarChart3,
    title: "Sistemas Empresariales",
    description:
      "Plataformas escalables diseñadas para empresas medianas y grandes con múltiples usuarios.",
  },
  {
    icon: Zap,
    title: "API y Integraciones",
    description:
      "Conectamos tus sistemas existentes con soluciones modernas sin disruption.",
  },
  {
    icon: Shield,
    title: "Seguridad Avanzada",
    description:
      "Infraestructura segura con cumplimiento de estándares internacionales.",
  },
  {
    icon: Lock,
    title: "Consultoría Digital",
    description:
      "Estrategia y transformación digital para posicionar tu empresa en la era tecnológica.",
  },
];

export default function ServicesSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Soluciones integrales adaptadas a las necesidades específicas de tu
            negocio
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ translateY: -8 }}
                className="group p-8 bg-gray-50 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center mb-6 group-hover:shadow-lg transition-shadow duration-300">
                  <Icon size={28} className="text-white" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>

                <motion.a
                  href="#contact"
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center gap-2 mt-4 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                >
                  Saber más →
                </motion.a>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
