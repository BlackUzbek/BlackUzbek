# IMKON LC — Futuristic 3D Learning Platform

Premium dark-mode website for **IMKON LC** with Uzbek demo content, 3D visuals, glassmorphism cards, neon motion details, registration flow, and a lightweight admin panel.

## Features

- Futuristic black/white/red visual system with cinematic gradients, neon glow, digital grids, and glassmorphism.
- Responsive React/Vite UI for desktop, tablet, and mobile.
- React Three Fiber / Drei hero centerpiece with floating books, rotating sphere, sparkles, realistic lights, and soft depth.
- Framer Motion microinteractions, hover transforms, parallax hero motion, animated testimonial carousel, and immersive scrolling sections.
- Uzbek placeholder content for hero, about, courses, mentors, testimonials, gallery, contact, and admin panel.
- Express + MongoDB-ready backend for registrations and editable site content.
- In-memory backend fallback for local demos when `MONGO_URI` is not set.

## Sections

1. Hero section with cinematic headline, 3D centerpiece, CTAs, and mouse movement tilt.
2. About IMKON LC with animated statistic cards and timeline visualization.
3. Courses with premium 3D hover cards.
4. Mentors with depth-focused profile cards.
5. Results and testimonials with carousel and achievement showcase.
6. Gallery / Learning Experience with 3D showcase cards.
7. Contact / Registration with futuristic form and interactive map-style panel.
8. Admin panel for editing demo content JSON and viewing registrations.

## Quick start

```bash
npm install
cp .env.example .env
npm run dev:full
```

Frontend: <http://localhost:5173>  
Backend: <http://localhost:4000>

## MongoDB setup

Set `MONGO_URI` in `.env`:

```bash
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/imkon-lc
VITE_API_URL=http://localhost:4000
```

Registrations are saved to MongoDB when `MONGO_URI` is available. Without MongoDB, the server uses an in-memory fallback so the UI can still be tested quickly.

## Scripts

- `npm run dev` — start Vite frontend.
- `npm run server` — start Express API and production static server.
- `npm run dev:full` — run frontend and backend together.
- `npm run build` — create production build.
- `npm run lint` — run ESLint.
- `npm start` — run production server.
