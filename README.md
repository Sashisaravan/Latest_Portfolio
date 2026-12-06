 <div align="center">

# Sashi Saravan S V

### Product Engineer | React.js | TypeScript | SQL Server

Building scalable, responsive, and user-focused web applications.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Portfolio-B46024?style=for-the-badge&logo=vercel&logoColor=white)](https://your-site.vercel.app)
[![Resume](https://img.shields.io/badge/Resume-Download-20232A?style=for-the-badge&logo=adobeacrobatreader&logoColor=white)](public/Sashi_Saravan_SV_Resume.pdf)
[![Email](https://img.shields.io/badge/Email-Contact%20Me-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:sashisaravan2000@gmail.com)

<br />

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Custom%20Properties-1572B6?style=flat-square&logo=css3&logoColor=white)

</div>

---

## Overview

A modern, responsive personal portfolio built to showcase my professional experience, technical skills, projects, and achievements.

Designed with a minimal aesthetic, smooth interactions, and a customizable theme system to deliver a consistent experience across desktop, tablet, and mobile devices.

## Features

- **Light & Dark Themes** – Seamless theme switching with smooth color transitions. Opens in light mode by default.
- **Interactive Hero Section** – Animated name underline, typewriter effect, profile image, and availability badge.
- **Floating Navigation** – Responsive navigation with active section highlighting and a compact mobile menu.
- **Scroll Progress Indicator** – Visual indicator that tracks page scrolling.
- **Experience Timeline** – Scroll-aware timeline with animated progress and active role highlighting.
- **Custom Cursor** – Interactive cursor effects for desktop devices, automatically disabled on touch devices.
- **Resume Download** – Easy resume access from the navigation, hero, and contact sections.
- **Back to Top** – Smooth scrolling navigation to the beginning of the page.
- **Responsive Design** – Optimized layouts for mobile, tablet, laptop, and desktop screens.
- **Accessibility** – Semantic HTML, keyboard focus indicators, and reduced-motion support.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React 18, JavaScript ES6+ |
| Build Tool | Vite 5 |
| Styling | CSS3, Custom Properties |
| Fonts | Bricolage Grotesque, Figtree |
| Development | React Hooks, Component-Based Architecture |
| Dependencies | React, React DOM |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm (included with Node.js)
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/your-username/your-repository.git
```

**2. Navigate to the project directory**

```bash
cd your-repository
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Generates an optimized production build |
| `npm run preview` | Previews the production build locally |

## Project Structure

```text
portfolio/
│
├── public/
│   ├── Sashi_Saravan_SV_Resume.pdf
│   ├── favicon/
│   └── images/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Experience.jsx
│   │   ├── Highlights.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── ScrollProgress.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── BackToTop.jsx
│   │   └── Icons.jsx
│   │
│   ├── data/
│   │   └── portfolio.js
│   │
│   ├── hooks/
│   │   ├── useTheme.js
│   │   ├── useRafScroll.js
│   │   ├── useScrollSpy.js
│   │   └── useTypewriter.js
│   │
│   ├── styles/
│   │   ├── index.css
│   │   ├── base.css
│   │   ├── ui.css
│   │   └── [component stylesheets]
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Customization

The portfolio uses a centralized data-driven structure, making it easy to update content without modifying individual components.

### Update Portfolio Content

Edit:

```text
src/data/portfolio.js
```

Update your:
- Personal information and contact details
- Professional experience
- Technical skills
- Projects and achievements
- Education and certifications
- Social media links

### Update Profile Image

1. Add your image inside the `public/` directory.
2. Update the photo property in `src/data/portfolio.js`.

```js
photo: `${base}Sashi_Img.jpg`,
```

### Customize Theme Colors

Modify the CSS variables in:

```text
src/styles/base.css
```

| Variable | Light Theme | Dark Theme |
|---|---|---|
| `--accent` | `#b46024` | `#b46024` |
| `--bg` | `#f6f3ef` | `#121110` |
| `--surface` | `#ffffff` | `#1b1917` |
| `--sec` | `#2f4a55` | `#8db1bc` |

### Change Default Theme

Open `src/hooks/useTheme.js` and update the initial theme state:

```js
useState('light');
```

Use `'dark'` to enable dark mode by default.

### Update Resume

Replace the existing PDF file:

```text
public/Sashi_Saravan_SV_Resume.pdf
```

Keep the same filename to maintain existing download links.

## Deployment

The project generates a static production build that can be deployed to platforms such as:

- **Vercel** – Recommended for simple deployment and automatic GitHub integration.
- **Netlify** – Deploy through GitHub or direct build uploads.
- **GitHub Pages** – Host the production build using GitHub Pages.

### Production Build

```bash
npm run build
```

The optimized production files will be available in the `dist/` directory.

### Deployment Configuration

| Setting | Value |
|---|---|
| Framework | Vite |
| Build
