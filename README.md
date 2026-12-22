# Keseekha N.S. — Personal Portfolio

A minimal, editorial-style personal portfolio website built with **React**, **Vite**, and **Lucide Icons** for **Keseekha N.S.**, a first-year B.Tech Information Technology student at KPR Institute of Engineering and Technology, Coimbatore, Tamil Nadu, India.

## Features

- **Editorial visual design** with Playfair Display headings, DM Sans body typography, generous whitespace, and a warm off-white, charcoal, muted sage, soft bronze, and deep forest green colour palette.
- **Responsive layout** across desktop, tablet, and mobile devices, including an accessible slide-out mobile navigation drawer.
- **Sticky navigation** with smooth scrolling and active section highlighting.
- **Subtle animations** respecting `prefers-reduced-motion`.
- **Modular content configuration** — update contact details, project links, and certificate PDFs from a single file (`src/data/portfolioData.js`).
- **Certificate preview modal** ready to display official PDFs or images placed inside `public/assets/certificates/`.
- **Ready for GitHub Pages** with relative asset paths (`base: './'`) and an automated GitHub Actions deployment workflow.

## Project Structure

```text
├── .github/workflows/
│   └── deploy.yml              # Automated GitHub Pages deployment
├── public/
│   └── assets/
│       └── certificates/       # Drop your real certificate PDFs/images here
├── src/
│   ├── components/             # Modular section components & paired CSS
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Certifications.jsx
│   │   ├── Skills.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolioData.js    # Centralized personal info, projects & links
│   ├── hooks/
│   │   ├── useActiveSection.js
│   │   └── useReveal.js
│   ├── styles/
│   │   └── global.css          # Design tokens, typography & shared utilities
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- npm (included with Node.js)

### Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Create a production build
npm run build

# 4. Preview the production build locally
npm run preview
```

> **Windows PowerShell tip:** If `npm` fails with an execution policy error, run `npm.cmd install`, `npm.cmd run dev`, or `npm.cmd run build` instead.

## Customising Placeholders

All editable details live in [`src/data/portfolioData.js`](src/data/portfolioData.js):

1. **Contact links** — Update `profile.contact.email`, `profile.contact.linkedin`, and `profile.contact.github` with your real details and set `isPlaceholder: false`.
2. **EcoSort AI links** — When ready, replace `repoUrl: null` (or add a demo link) inside the `projects` array.
3. **Certificates** — Add your real PDF or image files into `public/assets/certificates/` matching the filenames listed in `public/assets/certificates/README.md`, then change `hasFile: false` to `hasFile: true` in `src/data/portfolioData.js`.

## Deploying to GitHub Pages

This project is pre-configured with `base: './'` in `vite.config.js`, so it works cleanly on both repository subpaths (`https://<username>.github.io/<repo-name>/`) and custom domains without connecting to Lovable AI or any external builder.

### Option A: Automated Deployment via GitHub Actions (Recommended)

1. Push this project to a GitHub repository on the `main` branch.
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` will automatically build the site and publish `dist/` to GitHub Pages.

### Option B: Manual Build Check

```bash
npm run build
```

The production-ready static files are output to the `dist/` folder and can be hosted on GitHub Pages or any static hosting service.

## Credits

- Fonts: [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) & [DM Sans](https://fonts.google.com/specimen/DM+Sans) via Google Fonts
- Icons: [Lucide Icons](https://lucide.dev/)
