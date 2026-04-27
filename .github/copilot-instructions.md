# IronForge Gym Website

A modern Next.js gym website with TypeScript and Tailwind CSS.

## Project Setup

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Pages**: Home, Classes, Pricing, Contact

## Running the Project

```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run start  # Start production server
```

## Project Structure

- `src/app/page.tsx` - Home page with hero, features, classes preview, CTA
- `src/app/classes/page.tsx` - Classes listing page
- `src/app/pricing/page.tsx` - Pricing plans page
- `src/app/contact/page.tsx` - Contact form and info
- `src/app/layout.tsx` - Root layout with navbar and footer
- `src/app/globals.css` - Global styles and theme

## Customization

- Edit `src/app/globals.css` to change colors and theme
- Update metadata in `layout.tsx` for SEO
- Replace placeholder content in each page