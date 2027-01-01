# Saloni Upadhyay — Developer Portfolio

A modern, responsive single-page developer portfolio built with **React.js**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

## Quick Start

```bash
npm install
npm run dev
```

## How to Customize Your Details

Open **`src/data/portfolio.js`** — every personal detail is centralized in one place:

- **Profile Photo**: Place your photo at `public/profile.jpg` and set `profilePhoto: './profile.jpg'`.
- **Resume PDF**: Place your resume at `public/Saloni_Upadhyay_Resume.pdf` and set `resumeUrl: './Saloni_Upadhyay_Resume.pdf'`.
- **Email**: Set `email: 'your-email@example.com'`.
- **LinkedIn**: Set `linkedin: 'https://linkedin.com/in/your-handle'`.
- **Project Screenshots**: Place screenshots in `public/projects/` (for example `public/projects/securevault.png`) and set the project's `screenshot: './projects/securevault.png'`.

## Free Deployment

### Option 1: Netlify Drop
1. Run `npm run build`
2. Go to https://app.netlify.com/drop
3. Drag and drop the generated `dist` folder.

### Option 2: GitHub Pages
1. Push this project to a GitHub repository.
2. In `vite.config.js`, `base: './'` is already set so assets resolve cleanly on GitHub Pages.
3. Deploy the built `dist` folder via GitHub Actions or the `gh-pages` branch.
