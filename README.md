# Muhammad Taha — Portfolio Website

A modern, responsive personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Three.js**.

## Features

- Dark-first design with persistent **Dark / Light Mode** toggle.
- Four accent color themes cycling in order: **Blue → Purple → Green → Soft Red** (persisted in `localStorage`).
- Letter-by-letter **Preloader** respecting `prefers-reduced-motion`.
- Interactive **3D rotating Earth** built with Three.js and bundled world-atlas geography, pinning **Jhelum, Pakistan**.
- Filterable **Technology Stack** strictly matching confirmed tools and languages.
- Hover crossfade **About Me** portrait showcase.
- Vertical **Professional Experience** timeline.
- Centralized **Projects** registry covering all 13 documented Web, Mobile (with phone mockups), AI/ML, and Data Analytics projects.
- **Certifications & Achievements** gallery with full-size preview modal for all 7 entries.
- Validated **Contact** section with copy-email button, direct `mailto:` fallback, and optional Formspree/endpoint support.

---

## Replacing Assets (No Code Edits Required)

Place your files inside `public/assets/` using the exact paths below. Missing files automatically display clean, clearly labeled placeholders—never broken images.

### 1. Profile & About Photos
- `public/assets/profile/profile-1.jpg` (Hero circular portrait)
- `public/assets/profile/profile-2.jpg` (Optional secondary portrait)
- `public/assets/about/about-1.jpg` (Default About portrait)
- `public/assets/about/about-2.jpg` (Hover reveal About portrait)

### 2. CV PDF
- `public/assets/cv/Muhammad-Taha-CV.pdf`

### 3. Project Screenshots
- `public/assets/projects/smartlearn-ai.jpg`
- `public/assets/projects/employee-management.jpg`
- `public/assets/projects/qr-generator.jpg`
- `public/assets/projects/weather-app.jpg`
- `public/assets/projects/library-system.jpg`
- `public/assets/projects/gameverse.jpg`
- `public/assets/projects/gtsrb.jpg`
- `public/assets/projects/titanic-analysis.jpg`
- `public/assets/projects/usa-housing.jpg`

### 4. Mobile App Screenshots & APKs
- `public/assets/apps/medicore/screen-1.jpg`
- `public/assets/apps/grocery-app/screen-1.jpg`
- `public/assets/apps/career-app/screen-1.jpg`
- `public/assets/apps/notes-app/screen-1.jpg`

Optional APKs (add URLs in `src/data/projects.ts` under `apkUrl`):
- `public/assets/apps/medicore/medicore.apk`
- `public/assets/apps/grocery-app/grocery-app.apk`
- `public/assets/apps/career-app/career-app.apk`
- `public/assets/apps/notes-app/notes-app.apk`

### 5. Certificate Images (Use Privacy-Safe Redacted Copies)
> Redact any private CNIC or registration numbers before uploading public certificate previews.

- `public/assets/certificates/google-ai-professional.jpg`
- `public/assets/certificates/google-prompting-essentials.jpg`
- `public/assets/certificates/google-ai-essentials.jpg`
- `public/assets/certificates/google-business-intelligence.jpg`
- `public/assets/certificates/google-advanced-data-analytics.jpg`
- `public/assets/certificates/navttc-ai.jpg`
- `public/assets/certificates/uog-ai.jpg`

---

## Updating Links & Content

All personal data lives inside `src/data/`:

- **Social links, email, bio, CV path**: `src/data/portfolio.ts`
- **Technologies**: `src/data/technologies.ts`
- **Experience entries**: `src/data/experience.ts`
- **Projects (Live URL, GitHub URL, APK URL, Video URL, extra screenshots)**: `src/data/projects.ts`
- **Certificates**: `src/data/certificates.ts`

Action buttons (**Live Demo**, **GitHub**, **Download APK**, **Demo Video**) automatically stay hidden whenever their URL field is empty.

---

## Enabling Direct Contact Form Submission

Create a `.env` file (or configure an environment variable in Vercel):

```env
VITE_CONTACT_FORM_ENDPOINT="https://formspree.io/f/your-form-id"
```

When omitted, the contact form still validates input and opens the user's email app via a pre-filled `mailto:` link.

---

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and import the repository.
3. Vercel auto-detects **Vite**:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. (Optional) Add `VITE_CONTACT_FORM_ENDPOINT` under **Settings → Environment Variables**.
5. Click **Deploy**.
