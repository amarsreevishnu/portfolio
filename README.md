# Vishnu Raj R — Python Developer Portfolio

A modern personal portfolio website for **Vishnu Raj R**, a Python Developer based in Thiruvananthapuram, Kerala, built with React, Vite, Tailwind CSS, Framer Motion, GSAP, and Lucide Icons.

---

## Highlights

- **Obsidian & Emerald Atelier Design**: Clean architectural dark theme (`#090c10` / `#11161d`) with Emerald (`#10b981`) and Champagne Amber (`#f59e0b`) accents, `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono` typography.
- **Studio-Framed Hero Portrait**: Real profile portrait (`src/assets/vishnu-profile.jpg`) with subtle studio rim lighting and cursor-tilting frame, plus quick resume download.
- **CV-Aligned Sections**:
  - **About Me**: Summary grounded in Python, Django, Flask, FastAPI, OOP, REST APIs, PostgreSQL, MySQL, DSA, Git, and React.js.
  - **Skills**: Filterable categories matching your CV (*Programming Languages*, *Web Frameworks*, *UI Library*, *Database*, *Tools*, *Core Concepts & Others*).
  - **Experience**: **Zoondia Software PVT LTD** (`Jan 2023`) responsibilities and operational highlights.
  - **Education**: **Kerala University** (*B.Com Co-operation*) and **SreeNarayana Gurukulam Higher Secondary School** (*Commerce with Computer Application*, `March 2010 – March 2012`).
  - **Projects**: **BookMySalon**, **GreenNest**, **User Management System**, and **Netflix Clone** with preview graphics, expandable features, and detail modal.
  - **Contact**: Thiruvananthapuram location card, direct email (`vishnurajr555@gmail.com`), phone (`+91 95675 73782`), and `.env`-configurable form delivery.

---

## Project Structure

```text
3d-portfolio/
├── public/
│   ├── favicon.svg
│   └── Vishnu_Raj_R_Resume.pdf
├── src/
│   ├── assets/
│   │   ├── vishnu-profile.jpg
│   │   └── projects/
│   │       ├── bookmysalon-preview.svg
│   │       ├── greennest-preview.svg
│   │       ├── netflix-preview.svg
│   │       └── ums-preview.svg
│   ├── components/
│   │   ├── BrandIcons.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroPortrait.jsx
│   │   ├── MagneticButton.jsx
│   │   ├── MouseSpotlight.jsx
│   │   ├── Navbar.jsx
│   │   ├── Preloader.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── StudioBackdrop.jsx
│   │   ├── TechBadge.jsx
│   │   ├── TechIcon.jsx
│   │   └── TiltCard.jsx
│   ├── data/
│   │   ├── education.js
│   │   ├── experience.js
│   │   ├── navigation.js
│   │   ├── personal.js
│   │   ├── projects.js
│   │   ├── skills.js
│   │   └── social.js
│   ├── hooks/
│   │   ├── useActiveSection.js
│   │   ├── useDeviceCapabilities.js
│   │   └── useReducedMotion.js
│   ├── sections/
│   │   ├── AboutSection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── EducationSection.jsx
│   │   ├── ExperienceSection.jsx
│   │   ├── HeroSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   └── SkillsSection.jsx
│   ├── styles/
│   │   └── index.css
│   ├── utils/
│   │   ├── cn.js
│   │   ├── contactService.js
│   │   └── validators.js
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

---

## Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

## Lint & Production Build

```bash
npm run lint
npm run build
npm run preview
```

---

## Contact Form & Social Links Configuration

1. Configure real contact form delivery in `.env` using `VITE_CONTACT_PROVIDER` (`endpoint`, `formspree`, `web3forms`, or `emailjs`) as shown in `.env.example`.
2. Update placeholder GitHub and LinkedIn URLs in `src/data/social.js` and `src/data/projects.js` before publishing.
