# Delivery Republic 1 - Logistics Website

## Overview
A React-based logistics and delivery company website built with Vite, TypeScript, and Tailwind CSS.

## Tech Stack
- React 19.2.3
- Vite 6.2.0
- TypeScript 5.8.2
- Tailwind CSS (via CDN)
- React Router DOM 7.12.0
- Lucide React for icons

## Project Structure
```
/
├── index.html         # Entry HTML file
├── index.tsx          # React entry point
├── App.tsx            # Main app component with routing
├── components/        # Shared components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── WhatsAppButton.tsx
├── pages/             # Page components
│   ├── Home.tsx
│   ├── About.tsx
│   ├── Services.tsx
│   └── Contact.tsx
├── constants.tsx      # App constants and data
├── types.ts           # TypeScript type definitions
└── vite.config.ts     # Vite configuration
```

## Running Locally
- Development: `npm run dev` (runs on port 5000)
- Build: `npm run build`
- Preview: `npm run preview`

## Deployment
Configured as a static site deployment with `npm run build` and serves from the `dist` directory.
