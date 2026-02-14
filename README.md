# College Society Management System

Production-ready frontend for a premium SaaS College Society Management product.

## Stack

- **React 19** + **Vite** + **TypeScript**
- **Tailwind CSS** v3.4+ (dark mode via `dark` class on `<html>`)
- **Framer Motion** for animations
- **Lucide React** for icons
- **Recharts** for charts
- **React Router** v6.4+ with lazy-loaded routes
- **Context API** (Theme, Layout) — no Redux

## Features

- **Theme**: Light/Dark with animated Sun/Moon toggle, gradient background transition, `localStorage` persistence, glassmorphism cards
- **Design**: 8px grid, `rounded-3xl`, Inter font, neon accents (`#00f5ff`, `#a855f7`)
- **Layout**: Collapsible glass sidebar (desktop) → bottom nav (mobile), navbar with search, notifications (pulse), profile dropdown, theme toggle
- **Pages**: Dashboard (stats, Recharts line + doughnut, activity, upcoming events), Societies (3D tilt cards), Events (capacity bars, status badges), AI (recommendations + floating chatbot with bounce and ring pulse)
- **Animations**: Page fade/slide on route change, card hover scale + lift, sidebar width animation, event card hover + gradient border glow, floating chatbot bounce + outer ring pulse

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Folder structure

- `src/components/` — ThemeToggle, GlassCard, StatCard, SocietyCard, EventCard, Sidebar, Navbar, FloatingChatbot
- `src/context/` — ThemeContext, LayoutContext
- `src/hooks/` — useSidebarWidth (optional)
- `src/layouts/` — MainLayout
- `src/pages/` — Dashboard, Societies, Events, AI
