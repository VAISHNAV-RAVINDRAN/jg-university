# JG University — Redesigned Landing Page

A modern, editorial-luxury redesign of [jguni.in](https://jguni.in/) built with **Next.js 14** and **Tailwind CSS**.

## Design Direction

**Editorial Luxury-Academic** — deep navy base, warm gold accents, Playfair Display serif headlines, asymmetric section layouts, subtle noise grain, ambient glow orbs, and smooth scroll-reveal animations. Nothing generic about it.

## Features

- Sticky navbar with blur-glass scroll effect and mobile drawer
- Hero with parallax mouse-tracking orbs and animated stat cards
- Gold ticker/marquee bar
- About section with staggered reveal cards
- Tabbed Programmes section (UG / PG / Doctoral / Certificate)
- Campus & Strengths section with sticky left column
- Testimonials with carousel and thumbnail navigation
- CTA section with corner-bracket decorative frame
- Footer with full link groups
- Fully responsive across all breakpoints
- Scroll-triggered reveal animations (CSS only, no heavy libraries)
- Custom gold scrollbar

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS 3**
- **TypeScript**
- **Lucide React** (icons)
- Google Fonts: Playfair Display + DM Sans

## Deployment

Deploy to Vercel in one command:

```bash
npx vercel
```

Or push to GitHub and import on [vercel.com](https://vercel.com).

## Project Structure

```
app/
  layout.tsx      — root layout, metadata
  page.tsx        — page assembly
  globals.css     — base styles, animations, utilities
components/
  Navbar.tsx      — sticky nav + mobile drawer
  Hero.tsx        — hero with stats card
  TickerBar.tsx   — scrolling marquee
  About.tsx       — about + pillar cards
  Programmes.tsx  — tabbed programme listing
  Campus.tsx      — features grid
  Testimonials.tsx — carousel testimonials
  CTA.tsx         — call-to-action + contacts
  Footer.tsx      — full site footer
  RevealInit.tsx  — scroll reveal hook initializer
  useReveal.ts    — IntersectionObserver hook
```
