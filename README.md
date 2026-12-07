# Selective Saltwater Intrusion Forecasting: concept defense deck

Slide deck for the concept proposal defense of BSCS 3B, Group 5 (CC 208), Concept 2: forecasting which
coastal wells in Iloilo will turn salty, and when. Built as a web app so the diagrams animate step by step.

Companion repo: **saltwater-intrusion-demo**, the interactive well cross-section shown on slide 10.

## Run it

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5174
npm run build      # type-check and build to dist/
npm run preview    # serve the production build
```

## Presenting

| Key | Action |
| --- | --- |
| Space, Right arrow | Next step |
| Left arrow | Back |
| G | Slide navigator, including hidden Q&A slides A1 to A5 |
| F | Fullscreen |

A ready-made PDF backup is in [docs/deck-backup.pdf](docs/deck-backup.pdf).
To make a new one, open `/?static=1&print=all` in Chrome, print to PDF with margins set to None and
background graphics on. Animations turn off in that view and when the system asks for reduced motion.

## Project layout

```
src/
  App.tsx                  stage scaling, navigation, slide transitions, print view
  tokens.ts                slide list, click-step counts, motion easing
  styles.css               design tokens and animation keyframes (--accent, --accent-2)
  slides/                  one file per slide, plus AppendixSlides.tsx for Q&A
  components/              SlideFrame, MotionPrimitives, AquiferSection and shared visuals
public/media/              images used on slides
docs/deck-backup.pdf       static PDF of the whole deck
```

Every figure on the slides is cited; the full list is on slide 11.

Stack: Vite 6, React 18, TypeScript, framer-motion, Fontsource fonts (SIL Open Font License).
