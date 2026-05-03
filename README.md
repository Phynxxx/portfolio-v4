# portfolio-v4

A clean, modern personal portfolio built with Next.js (App Router) and TypeScript. Shows projects, skills, and contact details with a minimal design and fast performance.

---

## Table of contents
- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Install](#install)
  - [Local development](#local-development)
  - [Build & production](#build--production)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

---

## Features
- Next.js App Router (server + client components)
- TypeScript
- Responsive UI components (Hero, Projects, Skills, Contact, etc.)
- Simple data-driven content in `lib/portfolio-data.ts`
- Static assets served from `public/`

## Tech stack
- Next.js (App Router)
- React + TypeScript
- PostCSS (project includes `postcss.config.mjs`) and global CSS in `app/globals.css`

## Project structure
- `app/` — Next.js app routes and pages (`layout.tsx`, `page.tsx`)
- `components/` — Reusable React components (Navbar, Hero, Projects, ContactFooter, etc.)
- `lib/` — App logic and data (`portfolio-data.ts`)
- `public/` — Static assets
- Configs: `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`, `package.json`

## Getting started

### Prerequisites
- Node.js 18+ (or the version required by the Next.js setup)
- npm, yarn, or pnpm

### Install
Install dependencies:

```bash
npm install
# or
yarn
# or
pnpm install
```

### Local development
Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open http://localhost:3000 to view the site.

### Build & production
Build the app:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

Start the production server:

```bash
npm start
# or
yarn start
# or
pnpm start
```

Common scripts (if present in `package.json`):
- `dev` — start dev server (`next dev`)
- `build` — production build (`next build`)
- `start` — run built app (`next start`)
- `lint` — run ESLint

## Deployment
Recommended: Vercel — automatic support for Next.js projects.

- Connect the repository and set the framework preset to Next.js (App Router).
- Add environment variables in the hosting dashboard if your site requires any.

Other options: Netlify, Render, or self-hosting on a VPS/container.

## Contributing
Contributions are welcome. Typical workflow:

1. Fork the repo
2. Create a branch: `git checkout -b feat/your-feature`
3. Make changes, run linters/tests
4. Open a pull request with a clear description of your changes

Please follow the existing component and styling patterns.

## License
This project is available under the MIT License. Update or change the license in the repo root as needed.

## Contact
If you want to get in touch or report an issue, open an issue in the repository or contact the maintainer listed in the GitHub profile.

---

Generated and added to the repository by an assistant.
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
