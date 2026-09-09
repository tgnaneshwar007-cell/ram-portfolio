# Ram Kumar — Personal Portfolio

> A high-end **Neumorphism + Glassmorphism** portfolio website built with **React**, **Vite**, **Framer Motion**, and a custom dual-theme design system supporting **Light Mode (Default)** and **Dark Mode**.

---

## ⚡ Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173` to see your portfolio running live with Hot Module Replacement (HMR).

### 3. Build for Production
```bash
npm run build
```
The compiled, optimized production files will be placed in `ram-portfolio/dist/`.

---

## ✨ Design Features

- **Neumorphism + Glassmorphism**: Inspired by modern tactile UI kits featuring dual-direction shadows, inset grooves, and frosted glass panels (`backdrop-filter: blur(20px)`).
- **Dual Theme Support**: Starts in **Light Mode** by default and allows 1-click switching to **Dark Mode** via an animated tactile pill switch in the navigation bar. Theme choice is automatically saved in `localStorage`.
- **Centered Hero Layout**: Ram's photograph is isolated onto a clean transparent background (`ram-transparent.png`), centered on an elevated glassmorphic pedestal, and flanked by floating tech chips (`AI & ML Developer`, `Python · GenAI`, `Final-Year B.Tech`).
- **Deep Red Strategic Accents**: Deep crimson accents (`#E50914` / `#D80914`) for interactive buttons, progress indicators, active pills, and glows.
- **Interactive Case Study Modals**: Click any project to open a complete breakdown with the Problem, Architecture, Features, and Learnings.

---

## 🛠️ Centralized Content Files (`ram-portfolio/src/data/`)

| File | Purpose |
|------|---------|
| `ram-portfolio/src/data/profile.js` | Name, title, headline, email, GitHub, LinkedIn, location, and placement availability status |
| `ram-portfolio/src/data/projects.js` | Structured case studies (Problem, Solution, Tech Stack, Features, Learnings) |
| `ram-portfolio/src/data/skills.js` | Categorized technical competencies without fake percentage bars |
| `ram-portfolio/src/data/journey.js` | Academic timeline milestones (B.Tech AIML 2023–2027) |
| `ram-portfolio/src/data/focus.js` | Current daily practice objectives and placement preparation goals |

---

### Your Social & Contact Links

- **Email**: `t.gnaneshwar007@gmail.com`
- **LinkedIn**: `https://linkedin.com/in/ram-kumar-4703942a6`
- **GitHub**: `https://github.com/tgnaneshwar007-cell`

To update any of these, simply edit `ram-portfolio/src/data/profile.js`.
