# Tourism Website

A modern travel and tourism website built with `Next.js 14`, `TypeScript`, `Tailwind CSS`, `Framer Motion`, and `Swiper`.

The project includes a cinematic homepage, interactive travel sections, curated destination browsing, tour package listings, and dynamic package detail pages.

## Features

- Modern responsive UI for mobile, tablet, and desktop
- `Next.js 14` App Router structure
- Animated homepage hero with immersive travel visuals
- 3D-style coverflow sliders for popular destinations and featured tour packages
- Rich destination browsing page with search, region filters, spotlight section, and pricing
- Premium packages page with category filters, sorting, highlights, and comparison-friendly cards
- Dynamic package detail pages using `app/packages/[id]`
- Shared layout with custom navbar, footer, and global visual effects
- Custom favicon and cursor-following airplane animation

## Tech Stack

- `Next.js 14`
- `React 18`
- `TypeScript`
- `Tailwind CSS`
- `Framer Motion`
- `Lucide React`
- `Swiper`

## Project Structure

```text
app/
  layout.tsx
  page.tsx
  globals.css
  destinations/page.tsx
  packages/page.tsx
  packages/[id]/page.tsx
  contact/page.tsx

components/
  CTA.tsx
  DestinationCarousel.tsx
  FishCursor.tsx
  Footer.tsx
  Hero.tsx
  ImageGallery.tsx
  Navbar.tsx
  PackageCarousel.tsx
  Testimonials.tsx

data/
  destinations.ts
  packages.ts
```

## Pages

- `/` : homepage with hero, featured sections, testimonials, and CTA
- `/destinations` : destination discovery page with filtering and spotlight content
- `/packages` : packages listing page with search, sorting, and rich package cards
- `/packages/[id]` : dynamic package details page
- `/contact` : contact page

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Build

To create a production build:

```bash
npm run build
```

To run the production build locally:

```bash
npm run start
```

## Notes

- Remote images are loaded from `images.unsplash.com`
- Static travel data is stored in `data/destinations.ts` and `data/packages.ts`
- The project is designed as a polished front-end experience and can be extended later with booking APIs, authentication, CMS integration, or admin tools

## Future Improvements

- Destination detail pages
- Wishlist or saved trips
- Booking form and checkout flow
- CMS integration for dynamic content
- Backend API for real package availability


