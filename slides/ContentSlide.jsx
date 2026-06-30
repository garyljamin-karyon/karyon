import { Slide } from './Slide.jsx';
/* ContentSlide — white, title + icon feature rows, node corner accent */
export function ContentSlide() {
  const rows = [
    { icon: 'shield-alert.png', h: 'Early Detection', p: 'Surface liver-disease risk earlier from multimodal patient data.' },
    { icon: 'data-pie.png', h: 'Accurate Prognosis', p: 'Predict progression with omics-trained precision models.' },
    { icon: 'health-heart.png', h: 'Personalized Care', p: 'Tailor treatment to each patient\u2019s unique clinical profile.' },
  ];
  return (
    <Slide bg="var(--surface-2)" label="Content">
      <img src="../assets/patterns/corner.png" alt=""
        style={{ position: 'absolute', right: 0, top: 0, width: 240, opacity: .9 }} />
      <div style={{ position: 'absolute', left: 96, top: 88 }}>
        <div className="k-overline" style={{ fontSize: 14 }}>The Platform</div>
        <h2 style={{ margin: '12px 0 0', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 46, letterSpacing: '-.02em', color: 'var(--fg-1)' }}>
          Precision at every stage
        </h2>
      </div>
      <div style={{ position: 'absolute', left: 96, top: 250, right: 96, display: 'flex', flexDirection: 'column', gap: 26 }}>
        {rows.map(r => (
          <div key={r.h} style={{
            display: 'flex', gap: 24, alignItems: 'center', background: '#fff',
            border: '1px solid var(--border-1)', borderRadius: 18, padding: '26px 30px', boxShadow: 'var(--shadow-sm)',
          }}>
            <img src={'../assets/icons/' + r.icon} alt="" style={{ width: 58, height: 58, flex: '0 0 auto' }} />
            <div>
              <h3 style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 700, color: 'var(--fg-1)' }}>{r.h}</h3>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.45, color: 'var(--fg-2)' }}>{r.p}</p>
            </div>
          </div>
        ))}
      </div>
      <img src="../assets/logos/karyon-horizontal.png" alt="" style={{ position: 'absolute', left: 96, bottom: 40, height: 26, opacity: .85 }} />
    </Slide>
  );
}
