# Yeabsira.dev — Modular Portfolio

A production-grade, feature-based React + TypeScript portfolio built with Vite, Tailwind CSS, Framer Motion, and design tokens.

## Project Structure

```text
src/
  app/            App.tsx and root layout shell
  config/         site.ts (SEO, metadata, navigation, feature flags)
  data/           All portfolio content (profile, projects, skills, experience, credentials, socials)
  features/       Single-responsibility feature modules (hero, about, experience, projects, expertise, credentials, contact)
  components/
    layout/       Navbar, MobileMenu, Footer, Section, Container
    ui/           Reusable UI primitives (Button, Chip, Badge, Modal, ThemeToggle, MotionReveal)
  hooks/          useTheme, useScrollSpy, useReducedMotion
  services/       contactService.ts (Formspree integration isolated here)
  utils/          cn.ts, validators.ts
  styles/         tokens.css (CSS design tokens), globals.css
  types/          Shared TypeScript interfaces
  assets/         Local asset copies
```

## Adding or Updating Content

All content is decoupled from components and lives in `src/data/`:

- **Profile, Hero & About**: Edit `src/data/profile.ts`
- **Projects**: Add or update items in `src/data/projects.ts` (set optional `outcome` only when backed by real metrics; omit `liveUrl` to hide the live demo button)
- **Technical Expertise**: Edit `src/data/skills.ts`
- **Experience & Education**: Edit `src/data/experience.ts` (update placeholder date/employer fields as needed)
- **Credentials**: Edit `src/data/credentials.ts` and place certificate images in `public/assets/certificate.jpg`
- **Social Links**: Edit `src/data/socials.ts`

## Assets Required in `public/assets/`

- `public/assets/kiya.jpg` — Portrait photo
- `public/assets/HMS.jpg`, `public/assets/Hotel.jpg`, `public/assets/Restaurant.jpg` — Project previews
- `public/assets/certificate.jpg` — Siltawi Web Development Workshop certificate image
- `public/assets/cv.pdf` — Downloadable CV for the Contact section

## Scripts

- `npm run dev` — Start Vite development server
- `npm run typecheck` — Run TypeScript type checking
- `npm run lint` — Run ESLint across TypeScript files
- `npm run build` — Typecheck and build production bundle
