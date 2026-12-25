# Meloryn Page

The website for [Meloryn](https://github.com/whoashish115/meloryn-world), an original 2D platformer dreamed frame by
frame by a 180M-parameter world model. It presents the game, the model, how it was trained and what it achieves, on a
single page in the game's own pixel-art style.

Live at **[meloryn.whoashish.com](https://meloryn.whoashish.com)**.

## Table of contents

- [About the site](#about-the-site)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Build and deployment](#build-and-deployment)

## About the site

The page walks through the project from top to bottom:

- **Overview**: Lumi above the title, a short summary, the game playing at full size and at its real 256x144 size, and
  the key numbers (frame size, actions, parameters, tokens per frame, training hours and cost, frames seen).
- **Abstract** and **contributions**.
- **Environment**: the eight worlds, Lumi's animations, the monsters, the game's properties and how the training data
  is generated.
- **Method**: the training pipeline, the palette tokenizer, the diffusion transformer, the training objective and how
  frames are drawn at play time.
- **Training**: the two training phases, the compute and cost, the optimiser settings and the training curves.
- **Experiments**: the final results, accuracy against the number of frames ahead, and the drawing-steps study.
- **Related work**, **limitations**, **acknowledgements**, **citation** and **references**.

## Features

- Day and night themes, following the system setting until one is chosen.
- Pixel-art design: Pixelify Sans headings, pixel-perfect images and animated sprites drawn from the game itself.
- Figures drawn without chart libraries: training curves, accuracy by horizon, the causal attention mask (hover a
  row) and the per-frame noise of the training objective.
- Equations in native MathML.
- A navigation bar that follows the section being read, and a one-click copy of the BibTeX.
- Responsive from phones to wide screens.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) with React and TypeScript.
- Static export: the build is plain HTML, CSS, JavaScript and images, with no server.
- Fonts from Google Fonts through `next/font`: Pixelify Sans, Nunito and JetBrains Mono.

## Project structure

```
app/
  layout.tsx      page shell: fonts, metadata, the theme set before first paint
  page.tsx        all the page content: text, tables, figures and references
  ui.tsx          interactive components: navbar, theme toggle, sprites, monsters, figures, charts, copy button
  curves.ts       training-curve data, taken from the training logs
  globals.css     styles for both themes
public/media/     pictures and GIFs: gameplay, frames, sprites, the world figure, Lumi
next.config.mjs   static export settings
```

## Getting started

Requirements: Node.js 20 or newer.

```powershell
npm install
npm run dev      # development server at http://localhost:3123
```

## Build and deployment

```powershell
npm run build    # writes the static site to ./out
npm run serve    # previews the build at http://localhost:3124
```

The `out/` folder can be served by any static host. The live site is at https://meloryn.whoashish.com.

## License

Released under the [Apache License 2.0](LICENSE).
