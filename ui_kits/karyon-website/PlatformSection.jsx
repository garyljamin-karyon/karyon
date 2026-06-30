import { Button } from './Button.jsx';
/* PlatformSection — multi-organ ambition + research imagery, dark band */
export function PlatformSection() {
  const organs = ['Hepatology', 'Cardiology', 'Renal / CKD', 'Respiratory'];
  return (
    <section style={{ position: 'relative', background: 'var(--surface-deep)', overflow: 'hidden' }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto', padding: '88px 32px',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center',
      }}>
        <div style={{ borderRadius: 24, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,.4)' }}>
          <img src="../../assets/imagery/scientist-screen.png" alt="Researcher analyzing data"
               style={{ width: '100%', display: 'block' }} />
        </div>
        <div>
          <div className="k-overline" style={{ color: 'var(--k-green)' }}>One Platform</div>
          <h2 style={{ margin: '12px 0 18px', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 38, letterSpacing: '-.02em', color: '#fff', lineHeight: 1.12 }}>
            Built for the liver.<br/>Designed to scale.
          </h2>
          <p style={{ margin: '0 0 26px', fontSize: 16.5, lineHeight: 1.65, color: 'rgba(255,255,255,.78)' }}>
            Karyon’s multimodal AI core radiates across organ systems — integrating omics,
            imaging and clinical signals into a single, connected diagnostic intelligence.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 30 }}>
            {organs.map((o, i) => (
              <span key={o} style={{
                fontSize: 13.5, fontWeight: 700, padding: '9px 18px', borderRadius: 999,
                color: i === 0 ? '#063d28' : '#fff',
                background: i === 0 ? 'var(--k-green)' : 'rgba(255,255,255,.08)',
                border: i === 0 ? 'none' : '1px solid rgba(255,255,255,.22)',
              }}>{o}{i > 0 ? '  ·  soon' : ''}</span>
            ))}
          </div>
          <Button variant="onDark">See the Roadmap</KButton>
        </div>
      </div>
    </section>
  );
}
