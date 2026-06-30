import { Button } from './Button.jsx';
/* Hero — deep navy gradient, headline, CTA, futuristic imagery */
export function Hero() {
  return (
    <section style={{ position: 'relative', overflow: 'hidden', background: 'var(--grad-deep)' }}>
      {/* node texture accent */}
      <img src="../../assets/patterns/node-pattern-1.png" alt=""
        style={{ position: 'absolute', right: -40, bottom: -30, width: 360, opacity: .14, pointerEvents: 'none' }} />
      <div style={{
        maxWidth: 1200, margin: '0 auto', padding: '92px 32px 96px',
        display: 'grid', gridTemplateColumns: '1.05fr .95fr', gap: 56, alignItems: 'center',
      }}>
        <div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 22,
            padding: '7px 16px', borderRadius: 999, fontSize: 12.5, fontWeight: 700,
            letterSpacing: '.04em', color: '#fff', background: 'rgba(40,229,147,.16)',
            border: '1px solid rgba(40,229,147,.4)', whiteSpace: 'nowrap',
          }}>
            <span style={{ width: 7, height: 7, borderRadius: 999, background: 'var(--k-green)' }}></span>
            AI-POWERED LIVER CARE
          </div>
          <h1 style={{
            margin: 0, fontFamily: 'var(--font-display)', fontWeight: 900,
            fontSize: 56, lineHeight: 1.05, letterSpacing: '-.02em', color: '#fff',
          }}>
            Innovating the<br/>Future of <span className="k-text-gradient">Liver Care</span><br/>with AI
          </h1>
          <p style={{
            margin: '24px 0 32px', fontSize: 18.5, lineHeight: 1.65, maxWidth: 520,
            color: 'rgba(255,255,255,.8)', fontWeight: 400,
          }}>
            Bridging the gap between health challenges and cutting-edge solutions — early
            diagnosis, accurate prognosis, and personalized treatment strategies.
          </p>
          <div style={{ display: 'flex', gap: 14 }}>
            <Button variant="green" size="lg">Request a Demo</KButton>
            <Button variant="ghostDark" size="lg">Explore the Science</KButton>
          </div>
        </div>
        <div style={{ position: 'relative' }}>
          <div style={{
            borderRadius: 24, overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,.45)',
            border: '1px solid rgba(255,255,255,.12)', aspectRatio: '1/1',
          }}>
            <img src="../../assets/imagery/cells-molecules.jpg" alt="Liver cell research"
                 style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        </div>
      </div>
    </section>
  );
}
