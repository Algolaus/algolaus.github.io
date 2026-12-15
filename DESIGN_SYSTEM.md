# Algolaus Design System & Figma Integration Rules

This document defines the architecture, design tokens, component conventions, asset pipeline, and motion standards for the **Algolaus** website (`https://algolaus.github.io/`), providing deterministic rules for Figma MCP code generation and ongoing UI updates.

---

## 1. Token Definitions

All design tokens live in [`src/styles/tokens.css`](src/styles/tokens.css) using a three-layer CSS Custom Property architecture:

1. **Layer 1 — Primitives (`--palette-*`)**: Raw color values (Obsidian `#07080a`, Carbon `#0f1216`, Graphite `#161b22`, Alabaster `#f5f6f8`, Signal Cyan `#38bdf8`, Engineering Amber `#f97316`, Signal Green `#4ade80`, and scoped project accents).
2. **Layer 2 — Semantic (`--color-*`, `--font-*`, `--radius-*`)**: Role-based mappings consumed by layouts and components.
3. **Layer 3 — Components (`--card-*`, `--btn-*`, `--nav-h`)**: Component-specific sizing and surface defaults.

```css
/* src/styles/tokens.css */
:root {
  --color-bg: #07080a;
  --color-surface: #0f1216;
  --color-surface-elevated: #161b22;
  --color-border: rgba(255, 255, 255, 0.08);
  --color-border-strong: rgba(255, 255, 255, 0.18);
  --color-ink: #f5f6f8;
  --color-ink-muted: #98a1b2;
  --color-accent: #38bdf8;
  --color-accent-warm: #f97316;
  --font-heading: 'Archivo', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-body: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
}
```

> **Brand Color Guardrail:** Violet and lavender tones are strictly excluded from all surfaces, accents, glows, and shader outputs. Project-specific accents (`#E8192C` for RESHAPE, `#D99B52` for Nish Cafe, `#C89B7B` for Nobila Casa) remain scoped exclusively inside their interactive project previews.

---

## 2. Component Library

UI primitives and page sections live in `src/components/`. There is no external UI kit dependency; components use composable React + Tailwind v4 + Framer Motion primitives:

- **Motion & Interaction Primitives:**
  - `src/components/MagneticButton.tsx`: Spring-driven CTA pill (`stiffness: 400, damping: 30`) with mouse-only magnetic offset (`±5px`) and tap feedback (`scale: 0.97`).
  - `src/components/SpotlightCard.tsx`: `requestAnimationFrame`-throttled pointer-tracking container updating `--mx` / `--my` CSS variables for the radial hover glow.
  - `src/components/HeroShaderCanvas.tsx`: WebGL GLSL topographic contour light-field with CSS radial/grid fallback and pause/reduced-motion support.
- **Brand & Navigation:**
  - `src/components/AlgolausMark.tsx`: Geometric SVG prism monogram.
  - `src/components/Navbar.tsx`: Sticky translucent header with scroll progress bar (`useScroll` + `useSpring` `scaleX`) and accessible mobile drawer.
- **Content Sections:**
  - `src/components/HeroSection.tsx`
  - `src/components/ProjectsShowcase.tsx` (interactive sandboxes for RESHAPE, Nish Cafe, Nobila Casa)
  - `src/components/ArchitectureDiagram.tsx` (animated SVG signal flow diagram)
  - `src/components/CapabilitiesBento.tsx` (asymmetric bento grid + pausable marquee)
  - `src/components/StudioSection.tsx` (co-founder profiles & engineering principles)
  - `src/components/ContactSection.tsx` (interactive brief generator)
  - `src/components/Footer.tsx`

---

## 3. Frameworks & Libraries

- **UI Framework:** React `19.1` with TypeScript `5.8` (`strict: true`)
- **Build System & Bundler:** Vite `6.3` (`vite.config.ts`)
- **Styling:** Tailwind CSS `4.1` via `@tailwindcss/vite`
- **Motion:** Framer Motion `12.16` wrapped globally in `<MotionConfig reducedMotion="user">` (`src/App.tsx`)
- **Icons:** `lucide-react` `0.511`

---

## 4. Asset Management

- **Static Assets:** Stored in `public/` and referenced from site root (e.g., `/favicon.svg`).
- **Fonts:** Loaded via Google Fonts in `index.html` (`Archivo`, `Space Grotesk`, `JetBrains Mono`) with preconnect hints.
- **Procedural Visuals:** The hero background uses a runtime WebGL fragment shader (`HeroShaderCanvas.tsx`) capped at `dpr <= 1.5` instead of large video/bitmap assets, paired with an automatic CSS gradient/grid fallback when WebGL is unavailable.

---

## 5. Icon System

- **Standard UI Icons:** Imported individually from `lucide-react` (tree-shaken ES imports) with `aria-hidden="true"` when paired with visible labels.
- **Brand Mark:** `src/components/AlgolausMark.tsx` (inline JSX SVG) and `public/favicon.svg`.
- **Naming Convention:** PascalCase component names matching Lucide exports (`ArrowUpRight`, `QrCode`, `Sparkles`).

---

## 6. Styling Approach

- **Methodology:** Tailwind CSS v4 utility classes combined with semantic CSS custom properties in `src/styles/tokens.css` and component utilities in `src/index.css` (`.studio-container`, `.spotlight-card`, `.bg-arch-grid`, `.bg-film-grain`, `.nav-link-draw`).
- **Responsive Design:** Mobile-first grid breakpoints (`sm`, `md`, `lg`) with `clamp()` fluid spacing (`--section-py`, `--gutter-x`) and typography (`clamp(2.5rem, 5.4vw, 4.5rem)` for Hero H1). Verified down to `390px` mobile without horizontal overflow.
- **Accessibility & Motion:**
  - Minimum `44px` height on interactive buttons and nav targets.
  - Visible `2px solid var(--color-accent)` `:focus-visible` outlines.
  - Compositor-only animations (`transform`, `opacity`, `clip-path`).
  - `@media (prefers-reduced-motion: reduce)` and global `<MotionConfig reducedMotion="user">` disable continuous animations, plus explicit Pause/Play buttons for the shader, SVG signal pulses, and tech marquee.

---

## 7. Project Structure

```text
Algolaus_Website/
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD build & deploy
├── public/
│   └── favicon.svg                # Studio geometric icon
├── src/
│   ├── components/                # UI primitives & page sections
│   ├── data/
│   │   └── studio.ts              # Typed founders, projects, capabilities & architecture data
│   ├── styles/
│   │   └── tokens.css             # 3-layer CSS custom properties
│   ├── App.tsx                    # Root layout & MotionConfig
│   ├── index.css                  # Tailwind v4 entry & global utilities
│   └── main.tsx                   # React root mount
├── DESIGN_SYSTEM.md               # This design system rules file
├── index.html                     # Document head, fonts & metadata
├── package.json
├── tsconfig.json
└── vite.config.ts
```
