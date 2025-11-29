# DevAura Vision Portal

## Overview
A modern React-based web application built with Vite, TypeScript, and shadcn-ui components. This is a portfolio/service showcase website with a beautiful UI featuring 3D elements, particle backgrounds, and smooth animations.

## Tech Stack
- **Framework**: React 18.3.1
- **Build Tool**: Vite 5.4.19
- **Language**: TypeScript
- **UI Components**: shadcn-ui (Radix UI primitives)
- **Styling**: Tailwind CSS with animations
- **Routing**: React Router DOM
- **Animations**: Framer Motion
- **State Management**: TanStack React Query
- **Forms**: React Hook Form with Zod validation

## Project Structure
```
src/
├── components/
│   ├── ui/          # shadcn-ui components
│   ├── Footer.tsx
│   ├── Logo3D.tsx
│   ├── Navigation.tsx
│   ├── NavLink.tsx
│   └── ParticleBackground.tsx
├── pages/
│   ├── Home.tsx
│   ├── About.tsx
│   ├── Services.tsx
│   ├── ServiceCategories.tsx
│   ├── CategoryDetail.tsx
│   ├── Portfolio.tsx
│   ├── Contact.tsx
│   └── NotFound.tsx
├── hooks/          # Custom React hooks
├── lib/            # Utilities
└── assets/         # Static assets
```

## Development
- Dev server runs on port 5000 (required for Replit)
- Hot Module Replacement (HMR) enabled
- The workflow "Start application" runs `npm run dev`

## Deployment
- Deployment type: Static
- Build command: `npm run build`
- Output directory: `dist/`

## Recent Changes (Nov 29, 2024)
- Imported from GitHub and configured for Replit environment
- Updated Vite config to use port 5000 and host 0.0.0.0
- Configured HMR for Replit proxy support
- Set up deployment configuration for static hosting
- Added Replit-specific entries to .gitignore
