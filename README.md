# Chandrakant Singariya — Portfolio

## Live Link
[Visit my Portfolio](https://portfoliochandrakant.vercel.app/)

A modern, animated portfolio built with **React**, **Vite**, **Tailwind CSS**, and **GSAP**. Features a spiral particle animation background, liquid glass UI components, scrolling marquee text, and a dynamic hero video banner.

## Tech Stack

- **Framework:** React 19 + Vite 7
- **Styling:** Tailwind CSS 4
- **Animations:** GSAP, Motion (Framer Motion)
- **Icons:** Lucide React
- **Components:** Custom liquid glass cards, scroll marquee, spiral animation

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- npm

### Install & Run

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Lint
npm run lint
```

## Project Structure

```
MyPortfolio/
├── public/              # Static assets (images, video)
│   ├── hero.mp4         # Hero banner video
│   ├── photo.jpg        # Profile avatar
│   └── *.png/jpg        # Project screenshots
├── src/
│   ├── App.jsx          # Main app component
│   ├── index.css        # Global styles & animations
│   ├── main.jsx         # Entry point
│   ├── components/ui/   # Reusable UI components
│   │   ├── spiral-animation.tsx
│   │   ├── liquid-glass.tsx
│   │   ├── scroll-text-marquee.tsx
│   │   ├── dialog.tsx
│   │   ├── hero-1.tsx
│   │   └── hero-2-1.tsx
│   └── lib/utils.ts     # Utility functions
├── index.html           # HTML entry
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
└── package.json
```

## Deployment

### Option 1: Vercel (Recommended — Easiest)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **"Add New Project"** → Import your repository
4. Vercel auto-detects Vite — just click **Deploy**
5. Your site will be live at `https://your-project.vercel.app`

### Option 2: Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com) and sign in with GitHub
3. Click **"Add new site"** → **"Import an existing project"**
4. Select your repo, set:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy site**

### Option 3: GitHub Pages

1. Install the deploy plugin:
   ```bash
   npm install -D gh-pages
   ```

2. Add to `package.json` scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

3. Set the `base` in `vite.config.js`:
   ```js
   export default defineConfig({
     base: '/MyPortfolio/',
     // ... rest of config
   })
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

5. In your GitHub repo → Settings → Pages → set source to `gh-pages` branch

### Option 4: Manual / Any Static Host

```bash
npm run build
```

Upload the contents of the `dist/` folder to any static hosting provider (Firebase Hosting, AWS S3, Cloudflare Pages, etc.).

## License

© 2026 Chandrakant Singariya. All rights reserved.
