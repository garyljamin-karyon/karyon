import { Slide } from './Slide.jsx';
/* ClosingSlide — dark, thank you + contact */
export function ClosingSlide() {
  return (
    <Slide bg="var(--surface-deep)" label="Closing">
      <img src="../assets/patterns/node-pattern-1.png" alt=""
        style={{ position: 'absolute', left: -70, bottom: -90, width: 520, opacity: .14 }} />
      <div style={{ position: 'absolute', left: 96, top: '50%', transform: 'translateY(-50%)' }}>
        <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 76, letterSpacing: '-.02em', color: '#fff' }}>
          Let’s build the<br/>future of <span className="k-text-gradient">liver care</span>.
        </h2>
        <div style={{ marginTop: 40, display: 'flex', gap: 48, fontSize: 17, color: 'rgba(255,255,255,.8)' }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--k-green)', marginBottom: 8 }}>Contact</div>
            srinivas@karyon.bio<br/>www.karyon.bio
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--k-green)', marginBottom: 8 }}>Location</div>
            855 Maude Ave<br/>Mountain View, CA 94043
          </div>
        </div>
      </div>
      <img src="../assets/logos/karyon-white.png" alt="Karyon.Bio"
        style={{ position: 'absolute', right: 80, bottom: 64, height: 40 }} />
    </Slide>
  );
}
