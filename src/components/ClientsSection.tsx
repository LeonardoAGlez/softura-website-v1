"use client";

import { motion } from "framer-motion";

const clients = [
  { name: "TechCorp", industry: "SaaS" },
  { name: "FinanceHub", industry: "Fintech" },
  { name: "LogisticsPro", industry: "Logística" },
  { name: "HealthData", industry: "Salud" },
  { name: "EcommercePlus", industry: "E-commerce" },
  { name: "InsuranceAI", industry: "Seguros" },
];

export default function ClientsSection() {
  return (
    <section id="clients" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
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
            Empresas que confían en nosotros
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hemos trabajado con líderes de industria en diversos sectores
          </p>
        </motion.div>

        {/* Clients Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, staggerChildren: 0.1 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
        >
          {clients.map((client, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.08 }}
              className="flex items-center justify-center p-6 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-300 cursor-pointer"
            >
              <div className="text-center">
                <div className="w-12 h-12 mx-auto bg-gradient-to-br from-blue-400 to-cyan-400 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-lg font-bold text-white">
                    {client.name[0]}
                  </span>
                </div>
                <p className="font-semibold text-gray-900 text-sm">
                  {client.name}
                </p>
                <p className="text-xs text-gray-500">{client.industry}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 grid md:grid-cols-3 gap-8 text-center"
        >
          <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
            <p className="text-4xl font-bold text-blue-600 mb-2">150+</p>
            <p className="text-gray-600">Profesionales en el equipo</p>
          </div>
          <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
            <p className="text-4xl font-bold text-blue-600 mb-2">15</p>
            <p className="text-gray-600">Países con presencia</p>
          </div>
          <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
            <p className="text-4xl font-bold text-blue-600 mb-2">99.9%</p>
            <p className="text-gray-600">Disponibilidad de servicios</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
