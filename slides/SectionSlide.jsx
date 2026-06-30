import { Slide } from './Slide.jsx';
/* SectionSlide — gradient band, big section number + title */
export function SectionSlide() {
  return (
    <Slide bg="var(--grad-brand)" label="Section">
      <img src="../assets/patterns/node-pattern-1.png" alt=""
        style={{ position: 'absolute', right: -40, top: -60, width: 460, opacity: .18 }} />
      <div style={{ position: 'absolute', left: 96, top: '50%', transform: 'translateY(-50%)', right: 200 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 120, lineHeight: 1, color: 'rgba(255,255,255,.32)' }}>01</div>
        <h2 style={{ margin: '8px 0 0', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 56, letterSpacing: '-.02em', color: '#fff' }}>
          The Platform
        </h2>
        <p style={{ margin: '18px 0 0', fontSize: 20, lineHeight: 1.5, color: 'rgba(255,255,255,.85)', maxWidth: 620 }}>
          How Karyon’s multimodal AI turns complex liver data into precise, actionable care.
        </p>
      </div>
      <img src="../assets/logos/karyon-white.png" alt="Karyon.Bio"
        style={{ position: 'absolute', right: 64, bottom: 56, height: 34, opacity: .9 }} />
    </Slide>
  );
}
