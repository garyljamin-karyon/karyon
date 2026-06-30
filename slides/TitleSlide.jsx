import { Slide } from './Slide.jsx';
/* TitleSlide — deep navy with node pattern, white logo + big title */
export function TitleSlide() {
  return (
    <Slide bg="var(--grad-deep)" label="Title">
      <img src="../assets/patterns/node-pattern-1.png" alt=""
        style={{ position: 'absolute', right: -60, bottom: -80, width: 560, opacity: .16 }} />
      <div style={{ position: 'absolute', left: 96, top: 92 }}>
        <img src="../assets/logos/karyon-white.png" alt="Karyon.Bio" style={{ height: 52 }} />
      </div>
      <div style={{ position: 'absolute', left: 96, top: 300, right: 420 }}>
        <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--k-green)', marginBottom: 22 }}>Corporate Overview · 2024</div>
        <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 72, lineHeight: 1.04, letterSpacing: '-.02em', color: '#fff' }}>
          Innovating the Future of <span className="k-text-gradient">Liver Care</span> with AI
        </h1>
      </div>
      <div style={{ position: 'absolute', left: 96, bottom: 70, fontSize: 16, color: 'rgba(255,255,255,.6)', fontWeight: 500 }}>
        www.karyon.bio
      </div>
    </Slide>
  );
}
