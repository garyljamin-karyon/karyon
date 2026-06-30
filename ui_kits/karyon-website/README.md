# Karyon.Bio — Marketing Website UI Kit

A brand-accurate reconstruction of the Karyon.Bio corporate/marketing website. Built from the
brand guidelines (no production code or Figma was provided), so this is a faithful **visual
reconstruction**, not an import.

## Run
Open `index.html`. React + Babel are loaded from CDN; components are plain JSX files exported
to `window`. Tokens come from `../../colors_and_type.css`; assets from `../../assets/`.

## Components
| File | What it is |
|---|---|
| `Button.jsx` | `KButton` — pill button. Variants: `primary` (brand gradient), `green`, `outline`, `onDark`, `ghostDark`. Sizes `md` / `lg`. Hover lift. |
| `NavBar.jsx` | Frosted sticky top nav with horizontal logo + links + demo CTA. |
| `Hero.jsx` | Deep-navy gradient hero, eyebrow pill, gradient headline, dual CTA, futuristic imagery, node-pattern accent. |
| `FeatureGrid.jsx` | 4 capability cards using the bespoke gradient icon set; hover lift. |
| `PlatformSection.jsx` | Dark band — multi-organ platform ambition with research imagery and organ chips. |
| `CtaBanner.jsx` | Full-width gradient call-to-action with node texture. |
| `Footer.jsx` | Deep-navy footer with white logo, link columns, legal row. |

## Page composition (index.html)
NavBar → Hero → FeatureGrid → PlatformSection → CtaBanner → Footer.

## Brand notes
- Headlines in Gotham Black/Bold, tight tracking; the green→blue gradient highlights key words.
- Green (`#28E593`) is used sparingly as a spark (eyebrow dot, key CTA, accents).
- Three background modes: cool-white content, deep-navy drama bands, full-bleed imagery.
- Cards: white, hairline border, soft cool-blue shadow, hover lift.
