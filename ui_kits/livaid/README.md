# LivAid™ — Chat Product UI Kit

A brand-accurate reconstruction of **LivAid™ by Karyon** — the AI chat assistant for liver
data. Reconstructed from the brand book's "LivAid Bot" page and the supplied device mockup
(`ui-gadgets.png`); no production code was provided.

## Run
Open `index.html`. It's an interactive click-through: type a question in the composer and
press Enter / Send — LivAid shows a typing indicator, then returns a (canned) answer. The
query-history sidebar and uploaded-file list are static.

## Components
| File | What it is |
|---|---|
| `Mascot.jsx` | `Mascot` — the LivAid robot-head avatar (cropped from the logo) in a soft tile; `glow` prop for the greeting. Also `SendIcon`. |
| `Sidebar.jsx` | Left rail: LivAid logo, "New Query" CTA, scrollable query history, directory-path field, uploaded files (PDF/XLS chips). |
| `Message.jsx` | `MessageBubble` (user = brand-gradient right-aligned, bot = white left-aligned), `Greeting` banner, `TypingDots`. |
| `Composer.jsx` | Auto-submitting input with Enter-to-send, gradient send button, clinical disclaimer. |
| `index.html` | Assembles Sidebar + ChatHeader + message thread + Composer with working send → typing → reply state. |

## Brand notes
- The mascot's animated face = LivAid's "emotion AI" personality. Voice is friendly and
  encouraging (*"Thanks for all the input. Let's get you some answers!"*).
- User bubbles use the signature green→blue→navy `--grad-brand`; bot bubbles are clean white.
- No emoji — utility icons are inline Lucide-style SVGs (see ICONOGRAPHY in root README).
- Clinical-safety disclaimer under the composer.
