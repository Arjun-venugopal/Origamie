# Origamie — Creative Studio Website

A high-conversion creative agency and digital product studio web application built with **Next.js App Router**, **React 19**, **TypeScript**, **Framer Motion**, and **Lenis**.

---

## Overview

Origamie designs and engineers conversion-focused brand systems, web platforms, mobile applications, paid acquisition funnels, and commercial video production. The site features:

- Interactive 3D-tilt spotlight hero and kinetic services marquee
- Interactive 4-discipline **"What we do"** showcase (`Branding`, `Digital Marketing`, `Website Development`, `Video Production`)
- Editorial 5-step **"How we work"** timeline (`Discover` → `Strategize` → `Create` → `Launch` → `Optimize`)
- Filterable portfolio showcase (`/works`), services catalog (`/services`), brand story (`/about`), and WhatsApp-integrated inquiry form (`/contact`)
- Global **Header** with scroll-aware floating capsule dock and full-screen curtain menu, **GlobalCTA** section, and 4-column **Footer** mounted once in the root layout

---

## Tech Stack

- **Framework**: Next.js `16.2.9` (App Router, Turbopack, `next/font/google`, `next/image`)
- **UI Library**: React `19.2.4` + TypeScript `5` (`strict: true`)
- **Styling**: Scoped CSS Modules (`*.module.css`) + CSS design tokens in `src/app/globals.css`
- **Motion & Scrolling**: Framer Motion `12` + Lenis `1.3`
- **Icons**: Lucide React

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Type Check, Lint & Production Build

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

---

## Environment Variables

Create a `.env.local` file in the project root when deploying to a custom origin:

| Variable | Description | Default |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production base URL used for `metadataBase`, `sitemap.xml`, and `robots.txt`. | `https://origamie.in` |

*(No private secrets or backend API keys are required.)*

---

## Folder Structure

```text
origamie/
├── public/
│   ├── images/
│   │   ├── editorial/         # Shared studio editorial photography
│   │   ├── projects/          # Portfolio project thumbnails
│   │   └── services/          # Discipline mockups for What We Do
│   └── logos/                 # Brand emblems (crane-logo.png)
│
├── src/
│   ├── app/                   # Next.js App Router pages, metadata & SEO routes
│   │   ├── layout.tsx         # Root layout (fonts, metadataBase, Header, GlobalCTA, Footer)
│   │   ├── page.tsx           # Home route (/)
│   │   ├── globals.css        # CSS custom properties, typography base, page wrappers
│   │   ├── icon.svg           # Favicon
│   │   ├── not-found.tsx      # 404 fallback route
│   │   ├── robots.ts          # Dynamic robots.txt generation
│   │   ├── sitemap.ts         # Dynamic sitemap.xml generation
│   │   ├── about/             # /about route + about.module.css
│   │   ├── services/          # /services route + services.module.css
│   │   ├── works/             # /works route + works.module.css
│   │   └── contact/           # /contact route + contact.module.css
│   │
│   ├── components/
│   │   ├── layout/            # Global shell (Header, HeaderCurtainMenu, GlobalCTA, Footer, SmoothScroll)
│   │   ├── sections/          # Page sections (HeroSection, CapabilitiesSection, ProcessTimelineSection, etc.)
│   │   └── shared/            # Reusable cross-page components (PageHero, FloatingCrane, ServiceIcon)
│   │
│   ├── data/                  # Strongly typed domain data & brand constants
│   │   ├── about.ts
│   │   ├── company.ts
│   │   ├── faq.tsx
│   │   ├── navigation.ts
│   │   ├── process.ts
│   │   ├── services.ts
│   │   └── works.ts
│   │
│   ├── lib/
│   │   └── motion.ts          # Shared Framer Motion easing curves and reusable variants
│   │
│   └── types/
│       └── index.ts           # Shared TypeScript interfaces
│
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

---

## Component Organization & Naming Conventions

- **Server-First Pages**: Routes (`src/app/**/page.tsx`) remain React Server Components exporting route-specific SEO `metadata`, while interactive UI leaves use `'use client'`.
- **Single-Instance Chrome**: `SmoothScroll`, `Header`, `GlobalCTA`, and `Footer` live solely in `src/app/layout.tsx` so they persist across navigation and never duplicate.
- **Naming**:
  - React components and CSS Modules: `PascalCase` (`CapabilitiesSection.tsx`, `PageHero.module.css`)
  - Domain data & helpers: `camelCase` filenames (`services.ts`, `motion.ts`) with `UPPER_SNAKE_CASE` exported data constants (`CAPABILITY_DISCIPLINES`, `COMPANY_INFO`)
  - Folders: lowercase descriptive nouns (`layout`, `sections`, `shared`, `data`, `types`, `lib`)
