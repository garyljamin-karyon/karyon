# Karyon.Bio — Design System

> **Innovating the Future of Liver Care with AI**

This repository is a design system for **Karyon.Bio**: brand foundations (color, type,
logos, iconography, imagery), CSS tokens, preview cards for the Design System tab, and
high-fidelity UI kits recreating the company's product surfaces.

---

## 1. Company & Product Context

**Karyon Bio Ltd.** is an AI healthcare company focused on **liver disease** —
diagnostics, prognosis, and personalized treatment. The tagline across all materials is
*"Innovating the Future of Liver Care with AI."* The company is based in Mountain View, CA
(855 Maude Ave, Mountain View, CA 94043, US); founder & CEO listed in brand materials is
Srinivas Thirunagari (`srinivas@karyon.bio`, `www.karyon.bio`).

The brand story (from the brand guidelines) is encoded in the logo: **sharp angular
triangles** form a liver "in distress," while **smooth interconnected nodes** represent
AI-driven healing — chaos turning into order. Science + humanity, fragility + innovation.

While liver care is the flagship focus, marketing graphics show the platform's ambition
extends to a **multi-organ AI diagnostics platform** (Cardiology, CKD/renal, Respiratory)
radiating from the Karyon core.

### Products / surfaces represented
| Product | What it is |
|---|---|
| **Karyon.Bio** (corporate / marketing site) | The company brand & website — mission, platform, team, partners. Futuristic blue/teal medical imagery. |
| **LivAid™** (by Karyon) | An AI chat assistant product. Friendly robot mascot with an animated "emotion" face. Desktop + mobile chat UI: query history sidebar, document upload, conversational answers about liver data. Tagline-led, "randomized emotion AI bots for user engagement." |

### Sources provided
- `uploads/karyon-bio-brand-guidelines.pdf` — **20-page official brand book** (logo philosophy, geometry, color palette w/ hex+CMYK, gradients, proportions, typography, logo variations, minimal sizes, forbidden usage, patterns, business card, email signature, icon style, LivAid bot). This is the source of truth.
- Logo asset pack (horizontal, stacked, white, black, dark-bg, icon, favicon) — copied into `assets/logos/`.
- LivAid logo pack — `assets/logos/livaid-*`.
- Gradient icon set (`ic1`–`ic7`) — copied into `assets/icons/`.
- Brand pattern fragments (`e1`, `e2`, corners, timeline) — `assets/patterns/`.
- AI-generated marketing imagery (futuristic blue/teal labs, cells, molecules, scientists) and infographics (multi-organ wheel, liver hex-wheel) — `assets/imagery/`, `assets/graphics/`.
- Letterhead / footer — `assets/brand/`.

> No codebase or Figma file was provided — UI kits are reconstructed from the brand book,
> the LivAid device mockup (`ui-gadgets.png`), and marketing assets. Treat the LivAid kit
> as a faithful **brand-accurate reconstruction**, not a copy of production code.

---

## 2. Content Fundamentals (voice & tone)

**Vibe:** confident, hopeful, clinically credible. The brand pairs the weight of a serious
medical mission with an optimistic, forward-looking ("future of…") spirit. Language is
aspirational but never flippant.

- **Person:** Third-person / brand-voice for marketing ("Karyon.Bio's innovative
  AI-driven technology…"). Direct **"you"** appears in product/UX microcopy (LivAid:
  *"Thanks for all the input. Let's get you some answers!"*).
- **Casing:** Headlines use **Title Case** or ALL-CAPS for the wordmark (`KARYON.BIO`).
  Section labels in the brand book are ALL-CAPS ("COLOR PALETTE", "FORBIDDEN USAGE").
  The tagline is sentence-style Title Case: *"Innovating the Future of Liver Care with AI."*
- **Tone words:** transformation, innovation, hope, precision, trust, vitality, clarity,
  early diagnosis, personalized treatment.
- **Sentence style:** Marketing copy is warm and narrative ("A Fragile Beginning… The Power
  of Innovation… A Symbol of Hope"). Product copy (LivAid) is **friendly, casual, and
  encouraging**, with light personality from the mascot.
- **Emoji:** Not used in brand/marketing. LivAid's mascot conveys "emotion" through its
  **animated robot face** (eyebrow/eye glyphs) rather than emoji.
- **Numbers / claims:** Avoid unsubstantiated stats. The brand leans on mission and
  capability, not data-dumps.

**Examples**
- Tagline: *"Innovating the Future of Liver Care with AI."*
- Mission framing: *"bridging the gap between health challenges and cutting-edge solutions."*
- LivAid greeting: *"Thanks for all the input. Let's get you some answers!"*
- CTA style: short, imperative — *"DOWNLOAD NOW."*

---

## 3. Visual Foundations

**Color.** A cool, trustworthy palette of **blues** anchored by **deep navy/indigo**
(`#1A327C` / `#252584`) with a single vivid **teal-green** accent (`#28E593`) signifying
health, vitality and growth. Supporting blues span bright cyan `#2AC8DD`, teal `#0D919B`,
ocean `#1970A5`, bright blue `#2865DD`, royal `#004AA3`. **Rule of thumb:** navy/blue carries
structure and text; the green is a *spark* used sparingly (the dot in the "O" of KARY**O**N,
accents, success, key CTAs). Never recolor outside this palette (per guidelines).

**Gradients** are core to the identity. The signature ramp runs **teal-green → blue**
(`#28E593 → #2AC8DD → #2865DD`) or **green → deep blue** (`#28E593 → #004AA3`). Used for icon
fills, hero washes, hex/organ infographics, and accent strokes. Midtone stops are defined in
the brand book (pg 6) and mirrored in `colors_and_type.css`.

**Typography.** Corporate font is **Gotham-Pro** (Light/Medium/Bold/Black). The real Gotham
Pro web fonts are **self-hosted** in `fonts/` and wired into `colors_and_type.css` via
`@font-face`; Montserrat remains only as a fallback. Headlines are tight-tracked and heavy
(Black/Bold); body is light/regular and airy.

**Backgrounds.** Three modes: (1) clean **cool-white** (`#f5f8fb`) for content; (2) **deep
navy** sections (`#0c1742`/`#1A327C`) for drama, often with faint node-network texture or a
gradient wash; (3) **full-bleed photographic** hero imagery. Brand patterns are
*deconstructed logo nodes* (rounded connector dots + links) used as subtle texture or as
**corner/edge accents** (see `assets/patterns/`). Imagery is consistently **cool blue/teal,
futuristic, slightly glossy** — labs, cells, molecules, holographic data, scientists in
white coats. No warm tones, no grain, no b&w.

**Shape & radii.** Rounded, friendly geometry echoing the logo's connector nodes. Cards use
medium radii (`12–18px`); pills/buttons are fully rounded or `8–12px`. The **hexagon** is a
recurring infographic motif (organ wheel). Corner radius scale: 4 / 8 / 12 / 18 / 28 / pill.

**Cards.** White surface, soft **cool blue-tinted shadow** (`0 8px 24px rgba(15,27,48,.10)`),
thin `1px` light border (`#dde5ee`), generous padding. Elevated/brand cards may carry a
green or blue glow shadow. Avoid heavy borders; let shadow + whitespace separate.

**Shadows** are soft and blue-tinted (never neutral gray), scaling xs→lg, plus branded
glows (`--shadow-brand` ocean, `--shadow-green`).

**Borders.** Hairline `1px` in `--border-1/2`. Accent borders use brand blue or a gradient
stroke. Dividers are light and quiet.

**Motion.** Calm and precise — fades and gentle eases (`cubic-bezier(.22,.61,.36,1)`),
~200–320ms. Subtle lifts on hover, no bounces on UI chrome. The one playful exception is the
**LivAid mascot**, whose face animates ("emotion AI") and which may have a thinking/analyzing
indicator. Respect `prefers-reduced-motion`.

**Hover / press.** Hover: slight lift (`translateY(-2px)`) + deepened shadow, or a small
brightness/opacity shift; links shift toward royal blue. Press: scale down ~`.98` and/or
darken. Primary buttons darken their gradient on hover.

**Transparency / blur.** Used sparingly — frosted nav over imagery (`backdrop-filter: blur`),
translucent overlays on photographic heroes, glow halos behind the mascot. Not a glassmorphism
brand; glass is an accent, not the rule.

**Layout.** Centered max-width content (~1200px), generous air (the brand book stresses
"air around the logo is as vital as the design itself"). Comfortable section rhythm,
clear hierarchy, lots of whitespace. Fixed/sticky translucent top nav on the marketing site.

---

## 4. Iconography

The brand ships its **own bespoke icon set** (copied into `assets/icons/`). Two approved
treatments per the guidelines (pg 17):

1. **Gradient icons** — filled or line icons painted with the approved **green→blue gradient**
   (`--grad-icon`). Clean lines, **rounded shapes**, visual simplicity. Used on digital
   surfaces, presentations, dynamic visuals. *(This is the dominant, on-brand treatment —
   see `growth.png`, `checklist.png`, `shield-alert.png`, `people.png`, `data-pie.png`,
   `health-heart.png`, `org-structure.png`.)*
2. **Black-and-white icons** — same shapes, monochrome. For minimal/technical/print contexts.

**Style rules:** clean lines, rounded corners, simple geometry, consistent stroke,
proportional scaling, ample spacing. Icons should feel like a family with the logo's node
language.

- **No emoji** anywhere in brand/marketing.
- **No icon font** is defined by the brand. The bespoke PNGs are the canonical set and are
  bundled here.
- For UI work that needs icons **beyond** this small set, substitute **Lucide**
  (https://lucide.dev) via CDN — its thin, rounded-cap, geometric line style is the closest
  match to the Karyon look. Recolor Lucide strokes with the brand gradient or navy.
  *(Flag: Lucide is a substitution; Karyon's own set only covers ~7 concepts.)*
- The **LivAid mascot** (robot head with animated face) is an illustrative brand mark, not a
  utility icon — use the supplied logo assets, don't redraw it.

---

## 5. Index / Manifest

**Root**
- `README.md` — this file.
- `colors_and_type.css` — all color + type tokens (CSS custom properties) and semantic
  type classes. Import this into any artifact.
- `SKILL.md` — Agent-Skills-compatible entry point.
- `_ds_bundle.js` — **compiler-generated** bundle exposing every component on
  `window.KaryonBioDesignSystem_f96a4b`. Never edit by hand.

### Exported components

All UI-kit and slide components are formally exported (each `<Name>.jsx` has
`export function <Name>` + a sibling `<Name>.d.ts`) and compiled into `_ds_bundle.js`.
Consume them from any `@dsCard` HTML by loading the bundle and destructuring the namespace:

```html
<script src="../../_ds_bundle.js"></script>
<script type="text/babel">
  const { NavBar, Hero, Button } = window.KaryonBioDesignSystem_f96a4b;
</script>
```

| Group | Components |
|---|---|
| **Karyon Website** (`ui_kits/karyon-website/`) | `Button`, `NavBar`, `Hero`, `FeatureGrid`, `PlatformSection`, `CtaBanner`, `Footer` |
| **LivAid** (`ui_kits/livaid/`) | `Mascot`, `SendIcon`, `Sidebar`, `Message`, `Greeting`, `TypingDots`, `Composer` |
| **Slides** (`slides/`) | `Slide`, `TitleSlide`, `SectionSlide`, `ContentSlide`, `QuoteSlide`, `ClosingSlide` |

Each kit's `index.html` is the `@dsCard` preview for that directory — it loads the bundle
and composes the components into a full demo surface.

**Folders**
- `assets/logos/` — Karyon & LivAid logos (horizontal, stacked, white, black, dark-bg, icon, favicon).
- `assets/icons/` — bespoke gradient icon set (7 icons).
- `assets/patterns/` — deconstructed-node patterns, corner accents, timeline rail.
- `assets/imagery/` — full-bleed photographic brand imagery (cool blue/teal, futuristic).
- `assets/graphics/` — infographics (multi-organ platform wheel, liver hex-wheel, LivAid device mockup).
- `assets/brand/` — letterhead & footer.
- `preview/` — Design System tab cards (color, type, spacing, components, brand).
- `ui_kits/karyon-website/` — marketing site UI kit (README + index.html + JSX components).
- `ui_kits/livaid/` — LivAid chat product UI kit (README + index.html + JSX components).
- `slides/` — branded slide templates (title, section, content, quote, closing).

> **Caveat:** Lucide is a substitution for icons beyond Karyon's small bespoke set (see §4).
> UI kits are brand-accurate reconstructions, not imports of production code (none was
> provided). Gotham-Pro is the real, self-hosted brand font.
