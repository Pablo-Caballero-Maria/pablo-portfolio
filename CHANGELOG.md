# Changelog

All notable changes to the portfolio are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/). Every version is tagged (`vX.Y.Z`) in the repository.

## [Unreleased]

### Changed

- **The globe is projected in a Web Worker** (`src/lib/globe/globe.worker.ts`, called through Comlink): the world
  map's download and check and the ~180 country paths of every rotation (about 6.5 ms per frame) are computed off the
  page's main thread, which only turns the globe, handles the pointer and draws what comes back; its skeleton stays
  until the first frame is drawn.
- The project pages of sinophile (one practice mode with a practice screen, random exercises, no gamification, its
  data Web Worker, three sections in its navigation), piano and the simulator (their Web Workers) follow their
  repositories, with new sinophile images.
- **Tailwind only, no CSS of its own**: `globals.css` keeps nothing but Tailwind's configuration (the colour tokens of
  both themes, now `--color-*` theme variables, fonts, the page width and the animations), and every former rule is
  a utility class on its element: the page's defaults on `<html>` and `<body>`, the eyebrow, the hero's grid, the
  entrances, a project's stage and the prose of its page in `src/components/ui/classes.ts`, the nav underline, the
  timeline's filter, the details' chevrons, the photo reel and viewer, and the globe's paths, classed by its renderer
  (with `data-kind` and `data-on`). Nothing looks different. The scroll-spy hook is `src/hooks/useScrollSpy.ts`.
- Prettier sorts the Tailwind classes (`prettier-plugin-tailwindcss`), as in the other sites.

### Fixed

- The service worker serves Web Worker scripts with the URL they were asked for: Turbopack's worker bootstrap reads
  its configuration from the URL's `#params=…`, which a cached copy lost.

## [2.5.0] - 2026-11-26

### Added

- **Write to me**: a contact form (React Hook Form, checked by Zod) that opens the visitor's e-mail app with the
  message ready to send.
- **Security headers** on every response: a Content Security Policy, HSTS, `nosniff`, no framing, a strict referrer
  policy, `Cross-Origin-Opener-Policy` and `Permissions-Policy`. The end-to-end tests fail on any CSP violation.
- **Vercel Firewall**: a rule that logs scanners' probes, and the Bot Protection and AI Bots rulesets in log mode.
- A few subtle animations with **Motion**: the country's story, the globe's tooltip and the form's messages.

### Changed

- The site moved to **pablo-caballero.vercel.app** (the old address redirects to it).
- The theme is a **zustand** store; the globe's map and code load through **TanStack Query**, the map checked with
  **Zod** (which runs without `eval`, as the CSP requires).
- Project pages in step with the repositories: sinophile 1.3.0 (lesson 7, the HSK 2 list of HSK 3.0, flashcards
  that start on any face, its stack and security), piano 1.3.0 (security headers in both homes, its stack, the new
  address esp32-piano.vercel.app) and the heart-failure simulator 1.3.0 (the detailed 3D scene, the in-browser
  week, exact values in the calculator), with their current test counts.

## [2.4.0] - 2026-11-22

### Added

- **Works offline**: a service worker built with [Serwist](https://serwist.pages.dev) (`src/sw/`, served at
  `/serwist/sw.js`) precaches the build and downloads the home page and every project page at install, so the
  whole site opens without a connection after the first visit. Pages are network first; images are kept as they
  are seen. An `/~offline` page for anything not saved yet.
- **Skeleton loaders**: a project page's skeleton while a navigation loads it (`loading.tsx`), and a pulsing disc
  while the globe's code and map download.
- Tests: the service worker's routing and pages, the offline and loading pages (146 Vitest tests), and an
  end-to-end test that opens an unvisited project page offline (20 Playwright tests).

### Changed

- **The theme is light by default**, whatever the system prefers; the toggle switches to dark and remembers it,
  and the browser's theme colour follows the choice.
- The project pages in step with their repositories: sinophile's accounts with Better Auth, offline use and tests
  (132 Vitest, 16 Playwright); ESP32 Piano's Better Auth, offline page, light theme and tests (260 in all);
  Edge AI for heart failure's offline use, themes and tests (104 Vitest, 13 Playwright); typed MongoDB queries in
  Milan CDR and molecular activity (77 tests).
- Tailwind CSS is compiled by `@tailwindcss/turbopack`, declared in `next.config.ts` as in the other websites,
  instead of `@tailwindcss/postcss` and `postcss.config.mjs`. The CSS it produces is byte for byte the same.
- The icons are `lucide-react` (1.75.0, the version the other websites use) instead of the site's own set
  (`components/ui/icons.tsx`); GitHub's mark, which lucide doesn't have, stays an inline SVG
  (`components/ui/GitHubIcon.tsx`).
- The component files are named in PascalCase (`home/Hero.tsx`, `projects/ProjectCard.tsx`…), as in the other
  websites; so is the project card's test (`tests/components/ProjectCard.test.tsx`).

## [2.3.0] - 2026-11-21

### Added

- **Vercel Web Analytics** (page views, cookieless) and **Speed Insights** (Core Web Vitals of real visits), only in
  the build Vercel makes (`src/components/layout/vercel-telemetry.tsx`).
- Test coverage with `@vitest/coverage-v8` (`npm run test:coverage`), summarised on every CI run and published as a
  README badge.
- CI split into jobs (types, lint and formatting; tests with coverage; build and end-to-end tests), CodeQL,
  Dependabot (npm and Actions), secret scanning with push protection and a [security policy](SECURITY.md).
- [Licence](LICENSE) (MIT for the code; the personal content stays all rights reserved),
  [code of conduct](CODE_OF_CONDUCT.md), [CITATION.cff](CITATION.cff), issue templates (bug, content correction,
  suggestion) and a pull request template.
- A [wiki](https://github.com/Pablo-Caballero-Maria/pablo-portfolio/wiki) on the architecture, the content model,
  adding a project, theming, testing and deployment.

### Changed

- The project pages follow their repositories: sinophile's 14 and the simulator's 11 Playwright end-to-end tests,
  ESP32 Piano's 197 tests (a new privacy test) and the Vercel telemetry of the deployed apps.
- The README, reorganised with badges, a table of contents, diagrams and screenshots.

## [2.2.0] - 2026-11-21

### Added

- **Edge AI for heart failure** (`/projects/heart-failure-ai`), the fifth project: the ECG pipeline and the INT8
  neural network of the simulador-iot-icc wearable, its results and limits, the alert rules and the congestion
  index, with four new figures and a teal hue.

### Changed

- The molecular activity page describes its new pytest tests; ESP32 Piano counts 196 tests; sinophile, Milan CDR
  and ESP32 Piano mention their CI; Milan's cell 5059 leads received SMS and calls, as in the report.

## [2.1.0] - 2026-11-19

### Added

- Unit, content and component tests (Vitest + Testing Library), end-to-end tests (Playwright) for the home page, the
  theme and every project page, and CI on GitHub Actions.

## [2.0.0] - 2026-11-19

### Changed

- The portfolio rebuilt from a single `index.html` into a **Next.js** app (App Router, Tailwind CSS v4), statically
  generated: typed content in `src/content`, a projects section with a documentation page per project, an
  interactive globe, light and dark themes.

## [1.0.0] - 2026-11-10

### Added

- First version: a single-page portfolio and CV, deployed on Vercel from GitHub.

[Unreleased]: https://github.com/Pablo-Caballero-Maria/pablo-portfolio/compare/v2.5.0...HEAD
[2.5.0]: https://github.com/Pablo-Caballero-Maria/pablo-portfolio/compare/v2.4.0...v2.5.0
[2.4.0]: https://github.com/Pablo-Caballero-Maria/pablo-portfolio/compare/v2.3.0...v2.4.0
[2.3.0]: https://github.com/Pablo-Caballero-Maria/pablo-portfolio/compare/v2.2.0...v2.3.0
[2.2.0]: https://github.com/Pablo-Caballero-Maria/pablo-portfolio/compare/v2.1.0...v2.2.0
[2.1.0]: https://github.com/Pablo-Caballero-Maria/pablo-portfolio/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/Pablo-Caballero-Maria/pablo-portfolio/compare/v1.0.0...v2.0.0
[1.0.0]: https://github.com/Pablo-Caballero-Maria/pablo-portfolio/releases/tag/v1.0.0
