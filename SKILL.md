---
name: karyon-bio-design
description: Use this skill to generate well-branded interfaces and assets for Karyon.Bio (and its LivAid chat product), either for production or throwaway prototypes/mocks/decks. Contains essential design guidelines, colors, type, fonts, logos, icons, imagery, and UI kit components for prototyping liver-care / healthcare-AI experiences.
user-invocable: true
---

# Karyon.Bio Design Skill

Read **`README.md`** first — it holds the full brand context, content/voice rules, visual
foundations, and iconography guidance. Then explore the other files:

- **`colors_and_type.css`** — import this for all color + type tokens (CSS custom
  properties) and semantic type classes (`.k-h1`, `.k-body`, `.k-overline`, `.k-text-gradient`…).
  The real **Gotham Pro / Gotham** brand fonts are self-hosted in `fonts/` and wired via
  `@font-face`.
- **`assets/`** — logos (Karyon + LivAid), the bespoke gradient icon set, node patterns,
  and futuristic blue/teal imagery. Copy what you need; never redraw the logo or mascot.
- **`preview/`** — design-token reference cards (color, type, spacing, components, brand).
- **`ui_kits/karyon-website/`** — marketing-site components (NavBar, Hero, FeatureGrid,
  PlatformSection, CtaBanner, Footer + KButton).
- **`ui_kits/livaid/`** — LivAid chat product (Sidebar, Message bubbles, Composer, Mascot).
- **`slides/`** — branded 16:9 slide templates (title, section, content, quote, closing).

## How to use
- **Visual artifacts** (slides, mocks, throwaway prototypes): copy the assets you need and
  produce static/standalone HTML files for the user to view. Pull components from the UI kits.
- **Production code**: copy assets and follow the rules here to design natively in the brand.

## Brand quick-reference
- Palette: deep navy/indigo (`#1A327C`/`#252584`), royal blue `#004AA3`, supporting blues
  (`#2AC8DD` `#0D919B` `#1970A5` `#2865DD`), and a single vivid teal-green spark `#28E593`.
- Signature gradient: teal-green → blue (`--grad-brand` / `--grad-green-blue`).
- Font: **Gotham Pro** — Black/Bold headlines (tight tracking), Light/Regular body.
- Backgrounds: cool-white, deep-navy drama bands, or full-bleed futuristic imagery; subtle
  deconstructed-node patterns as texture/corner accents.
- Voice: confident, hopeful, clinically credible. Tagline: *"Innovating the Future of Liver
  Care with AI."* No emoji. Green used sparingly.

If invoked without guidance, ask the user what they want to build, ask a few focused
questions, then act as an expert Karyon.Bio designer who outputs HTML artifacts or
production code as needed.
