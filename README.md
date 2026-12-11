# Portfolio de Dia-Eddine Kadri

Site en ligne : https://dia-eddinekadri.vercel.app

One-page portfolio in French and English: experience, data and AI projects with their measured results, skills, education and contact. Every push to `main` is deployed by Vercel.

## Tech Stack

- React 18
- TypeScript
- Vite 5
- Tailwind CSS
- shadcn/ui + Radix UI
- Vitest + Testing Library

## Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- npm

### Installation

```bash
git clone <your-repository-url>
cd Dia-s-portfolio
npm install
```

### Run in development

```bash
npm run dev
```

Open the URL shown in your terminal (usually `http://localhost:5173`).

## Available Scripts

- `npm run dev` — start the Vite development server
- `npm run build` — create a production build
- `npm run build:dev` — build in development mode
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint
- `npm run test` — run tests once with Vitest
- `npm run test:watch` — run Vitest in watch mode

## Project Structure

```text
src/
  data/portfolio.ts      All the content, in French and English
  sections/              Header, Hero, Experience, Projects, Skills, Education, Team, Contact
  contexts/              Language choice, remembered between visits
  pages/                 Index, NotFound
  test/                  Content and page tests
```

To update the site, edit `src/data/portfolio.ts`: the tests check that every text exists in both languages. Colours are in `tailwind.config.ts`, global styles in `src/index.css`, photos in `public/images/`.

## Build & Deploy

```bash
npm run build
```

The generated static files are in `dist/` and can be deployed to platforms like Vercel, Netlify, GitHub Pages, or any static hosting service.

## License

This project is currently unlicensed. Add a `LICENSE` file if you want to define usage terms.
