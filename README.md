# Kelechi — Developer Portfolio

A premium, single-page developer portfolio built with React, TypeScript, Vite, Tailwind CSS v4, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/        All sections and shared UI pieces
  data/content.ts    All copy, project data, skills, timeline, links — edit here
  hooks/              Scroll-spy hook for nav highlighting
  index.css           Design tokens (colors, fonts, animations) + Tailwind
```

## Customizing

- **Content**: almost everything (name, projects, skills, timeline, contact links, status ticker text) lives in `src/data/content.ts`.
- **Colors/fonts**: edit the `@theme` block at the top of `src/index.css`.
- **Resume**: drop a `resume.pdf` file into the `public/` folder — the "Download Resume" button already points to `/resume.pdf`.
- **Links**: replace the placeholder `#`/`mailto:`/social URLs in `content.ts` with your real ones.

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Framer Motion
- React Icons
