# Softura Solutions Website - Development Guide

## Project Overview

Sitio web moderno para Softura Solutions, empresa de soluciones digitales y SaaS. Desarrollado con Next.js, TypeScript, Tailwind CSS y Framer Motion.

## Tech Stack

- **Frontend Framework**: Next.js 16.1.1 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Package Manager**: npm

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Global layout with metadata
│   ├── page.tsx            # Main home page
│   ├── globals.css         # Global styles and animations
│   └── favicon.ico
├── components/
│   ├── Header.tsx          # Navigation header with mobile menu
│   ├── HeroSection.tsx     # Hero section with CTA
│   ├── ServicesSection.tsx # 6-card service grid
│   ├── ValueProposition.tsx # Value prop with benefits
│   ├── ClientsSection.tsx  # Client logos and stats
│   ├── CTASection.tsx      # Call-to-action with contact
│   └── Footer.tsx          # Footer with links and contact
└── ...
```

## Key Features

1. **Responsive Design**: Mobile-first approach with Tailwind breakpoints
2. **Smooth Animations**: Framer Motion for all transitions and interactions
3. **Modern Color Scheme**: Blues (dark/light), cyan accents, grays
4. **Accessible Navigation**: Responsive navbar with mobile menu
5. **Professional Sections**: Hero, services, value prop, clients, CTA, footer
6. **Contact Integration**: Email and phone links in multiple sections
7. **Performance**: Optimized with Next.js and Tailwind

## Development Commands

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Create production build
npm start        # Start production server
npm run lint     # Run ESLint
```

## Customization Guide

### Adding New Sections

1. Create new component in `src/components/`
2. Import in `src/app/page.tsx`
3. Add component to page layout
4. Style with Tailwind and animate with Framer Motion

### Updating Colors

Edit CSS variables in `src/app/globals.css`:

```css
:root {
  --blue-primary: #0066ff;
  --blue-dark: #001a4d;
  --cyan-accent: #00d4ff;
  --gray-dark: #1f2937;
}
```

### Editing Services

Update the `services` array in `src/components/ServicesSection.tsx`:

```typescript
const services = [
  {
    icon: IconName,
    title: "Service Title",
    description: "Service description",
  },
  // ...
];
```

### Changing Contact Information

Update links in:

- `src/components/Header.tsx` (CTA button)
- `src/components/CTASection.tsx` (Email/Phone links)
- `src/components/Footer.tsx` (Contact info)

## Performance Tips

- Use Framer Motion `whileInView` for animations only when visible
- Optimize images with Next.js Image component if added
- Keep component file sizes manageable (split large components)
- Monitor bundle size with `npm run build`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

Ready for deployment on:

- Vercel (recommended)
- Netlify
- Docker
- Any Node.js hosting

## Future Enhancements

- Add blog section
- Integrate contact form backend
- Add testimonials carousel
- Implement dark mode toggle
- Add case studies section
- Performance metrics dashboard

## Notes

- All components use `'use client'` for Framer Motion compatibility
- Color scheme follows professional SaaS design trends
- Animations use reduced-motion awareness for accessibility
- Mobile menu auto-closes on navigation click

---

Last updated: January 14, 2026
