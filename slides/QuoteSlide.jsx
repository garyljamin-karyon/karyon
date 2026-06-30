import { Slide } from './Slide.jsx';
/* QuoteSlide — image left, big pull-quote right */
export function QuoteSlide() {
  return (
    <Slide bg="#fff" label="Quote">
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 520 }}>
        <img src="../assets/imagery/lab-research.png" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div style={{ position: 'absolute', left: 600, top: 0, bottom: 0, right: 96, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 120, lineHeight: .8, color: 'var(--k-green)', marginBottom: 8 }}>“</div>
        <blockquote style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 38, lineHeight: 1.25, letterSpacing: '-.01em', color: 'var(--fg-1)' }}>
          Through innovation and dedication, even the most challenging conditions can be met with precision and care.
        </blockquote>
        <div style={{ marginTop: 32, display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ width: 44, height: 3, background: 'var(--grad-green-blue)', borderRadius: 2 }}></span>
          <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--fg-2)' }}>Karyon.Bio — Brand Philosophy</span>
        </div>
      </div>
    </Slide>
  );
}
