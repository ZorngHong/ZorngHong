# CHHOEURN ZORNGHONG — Editorial Portfolio (React + Tailwind + Framer Motion)

Modern minimalist editorial portfolio built with **React 18**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Structure

- `src/data/portfolioData.js` — Single source of truth for profile info, portraits, achievements, skills (`DATA`, `BUILD`, `TOOLS`), projects, business advisory, and contact details.
- `src/components/Navbar.jsx` — Sticky glass navigation with smooth scroll, active section tracking, and mobile drawer.
- `src/components/Hero.jsx` — 3-column editorial hero with condensed typography, floating portrait cutout + switcher button, status card, latest project link, and animated statistics.
- `src/components/About.jsx` — Asymmetric editorial bio, education, interests, career goals, and philosophy.
- `src/components/Achievements.jsx` — Numbered editorial timeline highlighting milestones and recognition.
- `src/components/Skills.jsx` — `DATA`, `BUILD`, and `TOOLS` categories with filter controls and Lucide-badged sub-cards.
- `src/components/Projects.jsx` — Filterable visual project gallery with thumbnails and interactive case-study modal.
- `src/components/Business.jsx` — Independent consulting & technical brand showcase.
- `src/components/Contact.jsx` — Direct email copy, LinkedIn/GitHub cards, and validated email composer form.
- `public/images/` — Local portrait and project thumbnail assets.

## Running Locally

> **Prerequisite:** Install [Node.js (LTS)](https://nodejs.org/) so `npm` is available.

```bash
cd d:\potfolio\react-app
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```
