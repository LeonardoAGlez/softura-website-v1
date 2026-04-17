"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 via-white to-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block mb-4 px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold">
              ✨ Soluciones Digitales Innovadoras
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Transforma tu negocio con
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                {" "}
                tecnología SaaS
              </span>
            </h1>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              En Softura Solutions, desarrollamos soluciones empresariales
              escalables, automatización inteligente e integración de IA para
              acelerar el crecimiento de tu organización.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-xl transition-shadow duration-300"
              >
                Solicitar Demo <ArrowRight size={20} />
              </motion.a>

              <motion.a
                href="#services"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center gap-2 border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-300"
              >
                Conocer Más
              </motion.a>
            </div>

            {/* Stats */}
            <div className="mt-12 pt-8 border-t border-gray-200 flex gap-8">
              <div>
                <p className="text-3xl font-bold text-blue-600">50+</p>
                <p className="text-gray-600 text-sm">Proyectos Completados</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-blue-600">30+</p>
                <p className="text-gray-600 text-sm">Clientes Satisfechos</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-blue-600">5+</p>
                <p className="text-gray-600 text-sm">Años de Experiencia</p>
              </div>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-96 md:h-full"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/30 to-cyan-400/30 rounded-2xl blur-3xl"></div>
            <div className="relative bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl h-full flex items-center justify-center overflow-hidden">
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="text-center text-white"
              >
                <div className="text-6xl mb-4">💻</div>
                <p className="text-xl font-semibold">Plataforma SaaS Moderna</p>
                <p className="text-sm mt-2 opacity-90">
                  Escalable, Confiable, Innovadora
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
