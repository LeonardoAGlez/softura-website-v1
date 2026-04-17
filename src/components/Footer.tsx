"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  Producto: ["Características", "Precios", "Documentación", "API"],
  Empresa: ["Nosotros", "Blog", "Carreras", "Prensa"],
  Legal: ["Privacidad", "Términos", "Cookies", "Cumplimiento"],
  Soporte: ["Contacto", "FAQ", "Chat en vivo", "Tickets"],
};

const socialLinks = [
  { icon: "𝕏", url: "#" },
  { icon: "f", url: "#" },
  { icon: "in", url: "#" },
  { icon: "YT", url: "#" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto">
          {/* Grid Layout */}
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <Link
                href="/"
                className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4 block"
              >
                Softura
              </Link>
              <p className="text-sm text-gray-400 mb-6">
                Soluciones digitales innovadoras para empresas modernas.
              </p>

              {/* Social Links */}
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors text-sm font-bold"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Links Sections */}
            {Object.entries(footerLinks).map(([category, links], colIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (colIndex + 1) * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                  {category}
                </h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <Link
                        href="#"
                        className="text-sm hover:text-blue-400 transition-colors"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Contact Info Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8 py-8 border-y border-gray-800"
          >
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
              <div>
                <p className="text-xs text-gray-400 mb-1">Email</p>
                <a
                  href="mailto:contacto@softura.com"
                  className="text-sm hover:text-blue-400 transition-colors"
                >
                  contacto@softura.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
              <div>
                <p className="text-xs text-gray-400 mb-1">Teléfono</p>
                <a
                  href="tel:+34123456789"
                  className="text-sm hover:text-blue-400 transition-colors"
                >
                  +34 (123) 456-789
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
              <div>
                <p className="text-xs text-gray-400 mb-1">Ubicación</p>
                <p className="text-sm">Madrid, España</p>
              </div>
            </div>
          </motion.div>

          {/* Bottom Bar */}
          <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-400">
              © {currentYear} Softura Solutions. Todos los derechos reservados.
            </p>

            <div className="flex gap-6">
              <Link
                href="#"
                className="text-xs text-gray-400 hover:text-blue-400 transition-colors"
              >
                Política de Privacidad
              </Link>
              <Link
                href="#"
                className="text-xs text-gray-400 hover:text-blue-400 transition-colors"
              >
                Términos de Servicio
              </Link>
              <Link
                href="#"
                className="text-xs text-gray-400 hover:text-blue-400 transition-colors"
              >
                Política de Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
