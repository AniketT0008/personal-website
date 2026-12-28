# Aniket Thakur — Engineering portfolio

[Live portfolio](https://aniketthakur.vercel.app) · [STM32 validation](https://aniketthakur.vercel.app/projects/stm32-firmware) · [Gesture-controlled robot](https://aniketthakur.vercel.app/projects/gesture-controlled-robot)

A Next.js and TypeScript portfolio for embedded firmware, robotics and team hackathon projects. Each project has a shareable route and a keyboard-accessible dialog. The site supports light and dark mode.

## Local development

Use Node 22. Run `npm ci`, then `npm run dev` and open http://localhost:3000. The build fetches Google Fonts.

## Content

- Edit projects in `src/data/projects.ts` and featured order in `src/app/page.tsx`.
- Store artwork and recordings under `public/images` and `public/videos`. Supply a 1200 × 630 PNG in `public/social` named after each project ID.
- Project routes and the sitemap use the catalog. The STM32 case study links to the [firmware, test client and bench report](https://github.com/AniketT0008/STM32-Custom-Firmware/tree/main/Firmware-Validation).

## Checks and release

Run `npm run build` and `node scripts/check-portfolio.mjs`. The checks inspect generated pages, internal links, media paths and social images. Before release, test the expanded project list, dialogs, theme switch and Contact page at desktop and phone widths.

The production Vercel project is `aniketthakur`. The separate GitHub preview deployment does not establish that the production domain is current. Verify the public site against the release commit after deploying.
