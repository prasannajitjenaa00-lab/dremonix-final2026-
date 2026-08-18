# Dreamonix Solutions — React Project

A full-screen 3D hero website built with React 18, Canvas 2D, Framer Motion, GSAP-ready, and Tailwind CSS.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server (opens at http://localhost:3000)
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## 📁 Project Structure

```
dreamonix/
├── index.html                  # HTML entry point
├── vite.config.js              # Vite config
├── tailwind.config.js          # Tailwind config
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx                # React entry
    ├── App.jsx                 # Root component
    ├── index.css               # Global styles + Tailwind
    ├── data/
    │   └── index.js            # Projects, services, team, plans data
    ├── hooks/
    │   └── useMouseParallax.js # Mouse tracking hook
    └── components/
        ├── Loader.jsx          # Animated loading screen
        ├── Navbar.jsx          # Sticky nav + mobile menu
        ├── HeroSection.jsx     # 3D Canvas tree animation
        ├── Modal.jsx           # Project detail modal
        ├── SectionHeader.jsx   # Reusable section heading
        └── Sections.jsx        # About, Services, Portfolio,
                                # Team, Maintenance, Testimonials,
                                # Contact, Footer
```

## 🛠 Tech Stack

| Library              | Version   | Purpose                        |
|----------------------|-----------|--------------------------------|
| React                | 18.3      | UI framework                   |
| Vite                 | 5.3       | Build tool & dev server        |
| Framer Motion        | 11.2      | Page animations & transitions  |
| Tailwind CSS         | 3.4       | Utility-first styling          |
| Canvas 2D API        | Native    | 3D tree animation engine       |
| @react-three/fiber   | 8.16      | (ready for Three.js upgrade)   |
| @react-three/drei    | 9.105     | (ready for Three.js upgrade)   |
| GSAP                 | 3.12      | (ready for timeline animations)|

## 🌳 Tree Animation

The hero canvas renders a fully procedural glowing tree:

1. **Seed** — glowing seed appears at center
2. **Roots** — 6 root branches spread underground with energy flow
3. **Trunk** — grows upward with bezier curve + inner glow lines
4. **Energy orbs** — 8 orbs travel up the trunk (teal → gold)
5. **Branches** — 6 branches grow outward, each colour-coded per project
6. **Flowers** — 6-petal flowers bloom at branch tips with gold centers
7. **Project cards** — glass panels appear at each branch tip
8. **Crown aura** — ambient glow appears when tree is fully grown

Mouse parallax shifts the entire tree subtly. Hover a card to highlight its branch + flower. Click to open project modal.

## ✏️ Customisation

**Add a project:** Edit `src/data/index.js` → `projects` array and add a `branchDefs` entry.

**Change colours:** Edit CSS variables in `src/index.css` `:root` block.

**Add a section:** Create a new export in `src/components/Sections.jsx` and import it in `App.jsx`.

## 📦 Dependencies

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "framer-motion": "^11.2.10",
  "@react-three/fiber": "^8.16.8",
  "@react-three/drei": "^9.105.6",
  "three": "^0.165.0",
  "gsap": "^3.12.5",
  "react-scroll": "^1.9.0"
}
```
