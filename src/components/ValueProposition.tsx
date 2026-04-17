"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const benefits = [
  "Incremento de eficiencia operacional hasta 60%",
  "Reducción de costos mediante automatización",
  "Escalabilidad sin limitaciones técnicas",
  "Seguridad y cumplimiento normativo garantizado",
  "Soporte técnico especializado 24/7",
  "ROI medible en los primeros 90 días",
];

export default function ValueProposition() {
  return (
    <section
      id="value"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative order-2 md:order-1"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur-2xl"></div>
            <div className="relative bg-white rounded-2xl p-8 border border-gray-200">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl font-bold text-blue-600">📊</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">
                      Transformación Digital
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      95% Implementado
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl font-bold text-cyan-600">⚡</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">
                      Velocidad de Desarrollo
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      4x Más Rápido
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl font-bold text-green-600">
                      💰
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">
                      Retorno de Inversión
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      300% en Año 1
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              ¿Por qué elegir
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                {" "}
                Softura?
              </span>
            </h2>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Somos más que desarrolladores. Somos partners en tu transformación
              digital, comprometidos con el éxito de tu negocio.
            </p>

            {/* Benefits List */}
            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700 font-medium">{benefit}</span>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-xl transition-shadow duration-300"
            >
              Agendar Consulta Gratuita
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
