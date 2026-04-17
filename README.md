# Softura Solutions - Website Moderno SaaS

Una página web moderna y profesional para Softura Solutions, empresa especializada en soluciones digitales, desarrollo SaaS, automatización inteligente e integración de IA.

## 🎨 Características del Diseño

### Diseño Moderno y Responsive

- **Mobile-first**: Optimizado para todos los dispositivos (mobile, tablet, desktop)
- **Animaciones suaves**: Implementadas con Framer Motion para una experiencia fluida
- **Color scheme profesional**: Azules oscuros, azules claros, cian y grises
- **White space abundante**: Diseño limpio y minimalista
- **Tipografía moderna**: Sans-serif para máxima legibilidad

### Secciones Incluidas

1. **Header/Navbar**

   - Logo con gradiente azul-cian
   - Menú de navegación responsive
   - Botón CTA "Solicitar Demo"
   - Hamburger menu para dispositivos móviles

2. **Hero Section**

   - Título impactante con gradiente
   - Subtítulo descriptivo
   - Dos botones CTA (primario y secundario)
   - Estadísticas de confianza
   - Ilustración decorativa animada

3. **Servicios**

   - Grid de 6 servicios principales
   - Tarjetas con iconos modernos
   - Hover effects y animaciones
   - Servicios: IA, RPA, Sistemas Empresariales, API, Seguridad, Consultoría

4. **Propuesta de Valor**

   - Layout en dos columnas
   - Visual con estadísticas clave
   - Lista de beneficios con checkmarks
   - ROI y métricas de impacto

5. **Clientes**

   - Grid de logos de clientes
   - Estadísticas de empresa
   - Profesionales y cobertura geográfica

6. **Call-to-Action (CTA)**

   - Sección con fondo degradado azul
   - Botones de email y teléfono
   - Elementos decorativos animados

7. **Footer**
   - Enlaces organizados por categorías
   - Información de contacto
   - Enlaces sociales y políticas legales

## 🛠️ Tecnologías Utilizadas

- **Framework**: Next.js 16.1.1 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Animaciones**: Framer Motion
- **Iconos**: Lucide React

## 📦 Instalación y Ejecución

### Requisitos

- Node.js 18.0 o superior
- npm 9.0 o superior

### Pasos

```bash
# El proyecto ya está creado. Para ejecutarlo:
cd c:\Users\leonf\softura

# Inicia el servidor de desarrollo
npm run dev
```

El sitio estará disponible en `http://localhost:3000`

## 🚀 Comandos Disponibles

```bash
npm run dev      # Servidor de desarrollo con hot reload
npm run build    # Build optimizado para producción
npm start        # Inicia servidor de producción
npm run lint     # Ejecuta ESLint
```

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── layout.tsx          # Layout global
│   ├── page.tsx            # Página principal
│   ├── globals.css         # Estilos globales
│   └── favicon.ico
├── components/
│   ├── Header.tsx          # Navbar con navegación
│   ├── HeroSection.tsx     # Sección hero
│   ├── ServicesSection.tsx # Grid de servicios
│   ├── ValueProposition.tsx # Propuesta de valor
│   ├── ClientsSection.tsx  # Sección de clientes
│   ├── CTASection.tsx      # Llamado a la acción
│   └── Footer.tsx          # Pie de página
```

## 🎨 Personalización

### Colores

Definidos en `src/app/globals.css`:

- **Azul primario**: #0066ff
- **Azul oscuro**: #001a4d
- **Cian**: #00d4ff
- **Gris oscuro**: #1f2937

### Contenido

- **Header y navegación**: `src/components/Header.tsx`
- **Servicios**: `src/components/ServicesSection.tsx`
- **Clientes**: `src/components/ClientsSection.tsx`
- **Contacto**: `src/components/CTASection.tsx`

## 📱 Responsividad

Optimizado para:

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: 1024px+

## ✨ Características Especiales

✅ Scroll suave automático  
✅ Animaciones Framer Motion  
✅ Hover effects dinámicos  
✅ Formularios de contacto  
✅ Grid responsive  
✅ SEO optimizado  
✅ Performance optimizado

## 🚀 Despliegue

### Vercel (Recomendado)

```bash
npm install -g vercel
vercel
```

### Otras plataformas

- Netlify: Conecta tu repositorio Git
- Docker: Containeriza la aplicación
- Servidor propio: Deploy manual con `npm run build`

## 📞 Contacto

- **Email**: contacto@softura.com
- **Teléfono**: +34 (123) 456-789
- **Ubicación**: Madrid, España

---

**Versión**: 1.0.0  
**Última actualización**: 14 de enero de 2026

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
