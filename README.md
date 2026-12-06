# Sashi Saravan S V – Portfolio (React + Vite)

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the build
```
Requires Node.js 18 or newer.

## Project structure
```
public/
  Sashi_Saravan_SV_Resume.pdf      resume used by every Download button
src/
  data/portfolio.js                all content (edit text here)
  hooks/                           useTheme, useRafScroll, useScrollSpy, useTypewriter
  components/
    Navbar, Hero, Experience, Highlights, Projects,
    Skills, Education, Contact, Footer          one file per section
    ScrollProgress, CustomCursor, BackToTop,
    ResumeButton, SectionHeading, Icons         shared pieces
  styles/
    base.css, ui.css, navbar.css, hero.css, experience.css, highlights.css,
    projects.css, skills.css, education.css, contact.css, footer.css, ...
    index.css                      imports all of the above
```

## Common edits
- **Add your photo:** copy it to `public/photo.jpg`, then in `src/data/portfolio.js` set
  `photo: \`${base}photo.jpg\``.
- **Update the resume:** replace `public/Sashi_Saravan_SV_Resume.pdf` (keep the filename).
- **Add LinkedIn / GitHub:** add the URLs to `profile` and add two tiles in `Contact.jsx`.
- **Colours:** change the CSS variables at the top of `src/styles/base.css`
  (`--accent` is #B46024; dark theme values are in the `[data-theme="dark"]` block).
- **Deploying under a sub-path** (e.g. GitHub Pages): set `base: '/repo-name/'` in `vite.config.js`.
