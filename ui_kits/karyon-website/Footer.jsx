/* Footer — deep navy, logo + columns */
export function Footer() {
  const cols = [
    { h: 'Platform', items: ['Diagnostics', 'Prognosis', 'Personalized Care', 'LivAid'] },
    { h: 'Company', items: ['About', 'Science', 'Team', 'Careers'] },
    { h: 'Resources', items: ['Publications', 'Press', 'Contact', 'Privacy'] },
  ];
  return (
    <footer style={{ background: 'var(--surface-deep)', padding: '64px 32px 36px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 40 }}>
          <div>
            <img src="../../assets/logos/karyon-white.png" alt="Karyon.Bio" style={{ height: 40, marginBottom: 18 }} />
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: 'rgba(255,255,255,.6)', maxWidth: 280 }}>
              Innovating the Future of Liver Care with AI.<br/>
              855 Maude Ave, Mountain View, CA 94043
            </p>
          </div>
          {cols.map(c => (
            <div key={c.h}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--k-green)', marginBottom: 16 }}>{c.h}</div>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 11 }}>
                {c.items.map(i => (
                  <li key={i}><a href="#" style={{ fontSize: 14, color: 'rgba(255,255,255,.72)', textDecoration: 'none' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,.72)'}>{i}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 48, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,.12)', display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: 'rgba(255,255,255,.5)' }}>
          <span>© 2024 Karyon Bio Ltd. All rights reserved.</span>
          <span>www.karyon.bio</span>
        </div>
      </div>
    </footer>
  );
}
