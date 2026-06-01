# GIRI — Creative Direction & Digital Systems

A premium, highly interactive, and cinematic single-page portfolio website built for a solo creative practice. GIRI is engineered with a strict minimalist aesthetic, fluid typography, dark-mode styling, and rich micro-animations that deliver a high-end digital experience.

> **Live Demo**: [Visit GIRI](https://giridhar-program.github.io/portfolio_demo_2/)

---

## ── Design Philosophy & Aesthetics

GIRI's interface is designed to feel alive, responsive, and tactile. It treats digital space as a premium gallery where every layout constraint is intentional and every interaction feels premium.

- **Color Palette**: Sleek dark mode anchored in deep carbon/obsidian shades (`#0C0C0E` base) paired with a luxurious silk accent color (`#E6DDD0`).
- **Typography**: A bold, editorial contrast between the geometric display typeface **Syne** (for primary headings and statement text) and the hyper-clean **DM Mono** (for micro-content, labels, and structured data).
- **Tactile Texture**: A custom-animated film grain shader overlay (`.giri-grain`) spanning the viewport to provide a tangible, cinematic texture.
- **Fluid Scale**: Fully responsive typography using modern CSS `clamp()` bounds, ensuring the copy scales organically across screen sizes without layout breakage.

---

## ── Core Interactive Features

GIRI features bespoke, high-performance interactions powered by **Next.js 15**, **TypeScript**, and **Framer Motion**:

1. **Fluid Custom Cursor (`GiriCursor`)**:
   - A hardware-accelerated interactive circle that follows mouse coordinates via smooth spring physics (`useSpring`).
   - Dynamically scales up and alters opacity when hovering over interactive elements (`a`, `button`), leveraging `mix-blend-mode: difference` for high-contrast visibility.

2. **Hero Name Scramble Effect (`useScramble`)**:
   - Upon page load, the signature title "GIRI" dynamically scrambles itself with randomized alphabetic sequences before resolving into the final letters, capturing immediate user attention.

3. **Responsive Glass Navigation (`GiriNav`)**:
   - Features a stateful floating navigation header that shrinks and morphs into a blur-filtered glassmorphic bar (`backdrop-filter`) upon scroll.
   - Leverages a custom dynamic clip-path overlay panel for a premium navigation drawer on mobile viewports.

4. **Expertise Accordion Grid (`GiriServices`)**:
   - A highly custom accordion component.
   - When a service item is activated, it expands with custom height grid scaling.
   - Simultaneously, all inactive service items dim in opacity and subtly blur (`filter: blur(1.5px)`), focusing 100% of the user's focus on the expanded topic.

5. **Scroll-Bound Word Manifesto (`GiriPhilosophy`)**:
   - A word-by-word opacity and color reveal that is directly linked to the user's scroll progress (`scrollYProgress`).
   - A dramatic cinematic architectural background photo (`temple.jpg`) smoothly fades in behind the text as the manifesto reveals itself.

6. **Clip-Path Number Parallax (`GiriEvidence`)**:
   - An elegant parallax layout where the large background "07" number dynamically crops itself (`clipPath: inset()`) relative to the viewport scroll position, revealing quantitative statistics underneath.

7. **SVG Perimeter Border Trace (`GiriContact`)**:
   - The primary CTA ("Start a Conversation") dynamically calculates its exact perimeter (`getBoundingClientRect`) and traces a continuous thin stroke around its custom SVG border in real-time as the cursor hovers.

---

## ── Technology Stack

- **Core**: Next.js 15 (React 19, TypeScript)
- **Styling & Shaders**: Pure CSS3 (Custom Properties, HSL Scale, SVG Shaders, Keyframe Animations)
- **Animation Suite**: Framer Motion 12
- **Hosting / Platforms**: Ready for Vercel, Netlify, or Static GitHub Pages deployment.

---

## ── Directory Structure

```filepath
giri/
├── src/
│   └── app/
│       ├── globals.css      # Design tokens, grain shaders, interactive component styles
│       ├── layout.tsx       # Root layout wrapper with custom SEO metadata configuration
│       ├── page.tsx         # Main entry page containing GiriPage and interactive components
│       └── images/          # Image assets (portrait.jpg, temple.jpg, road.jpg, street.jpg)
├── public/                  # Static assets and public directory
├── package.json             # NPM dependencies & task runners
└── tsconfig.json            # Strict TypeScript configuration
```

---

## ── Getting Started

### Prerequisites

Ensure you have **Node.js** (v18.x or later) installed on your system.

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd giri
   ```

2. Install all development and core dependencies:
   ```bash
   npm install
   ```

### Running Locally

To launch the project in development mode with hot-reloading:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the portfolio.

### Building for Production

To create a highly optimized production bundle:

```bash
npm run build
```

The output will be compiled into the `.next` directory (or static export `out` folder if configured).

---

## ── SEO & Accessibility

- **Semantic Layout**: The code is structured using clean HTML5 structural elements (`nav`, `main`, `section`, `footer`) with appropriate ARIA roles (`role="dialog"`, `role="navigation"`, `aria-expanded`, `aria-modal`) for full accessibility compliance.
- **SEO Metadata**: Located directly in `src/app/layout.tsx` for optimal search engine crawlability and indexation:
  - Page Title: `GIRI — Creative Direction & Digital Systems`
  - Meta Description: `Solo creative practice. Defining vision, building structure, making work that holds shape under pressure.`
- **Reduced Motion Support**: Out-of-the-box compatibility with the OS-level "Reduce Motion" setting (`@media (prefers-reduced-motion: reduce)`). This automatically halts text scrambling, cursor transforms, and layout transitions, replacing them with instantaneous high-performance static rendering.

---

## ── License

Copyright &copy; 2024 GIRI. All rights reserved. Created for showcase and creative direction reference.
