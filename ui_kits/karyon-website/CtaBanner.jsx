import { Button } from './Button.jsx';
/* CtaBanner — gradient call-to-action band */
export function CtaBanner() {
  return (
    <section style={{ background: 'var(--surface-2)', padding: '20px 32px 88px' }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto', position: 'relative', overflow: 'hidden',
        background: 'var(--grad-brand)', borderRadius: 28, padding: '60px 56px',
        boxShadow: 'var(--shadow-brand)',
      }}>
        <img src="../../assets/patterns/node-pattern-1.png" alt=""
          style={{ position: 'absolute', right: -20, top: -30, width: 280, opacity: .18 }} />
        <div style={{ position: 'relative', maxWidth: 640 }}>
          <h2 style={{ margin: '0 0 14px', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 36, letterSpacing: '-.02em', color: '#fff' }}>
            Ready to transform liver care?
          </h2>
          <p style={{ margin: '0 0 28px', fontSize: 17, lineHeight: 1.6, color: 'rgba(255,255,255,.9)' }}>
            Partner with Karyon.Bio to bring precision diagnostics and personalized treatment to your patients.
          </p>
          <div style={{ display: 'flex', gap: 14 }}>
            <Button variant="onDark" size="lg">Request a Demo</KButton>
            <Button variant="ghostDark" size="lg">Contact Us</KButton>
          </div>
        </div>
      </div>
    </section>
  );
}
