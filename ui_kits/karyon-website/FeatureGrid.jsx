/* FeatureGrid — capability cards using bespoke gradient icons */
export function FeatureGrid() {
  const features = [
    { icon: 'shield-alert.png', title: 'Early Detection', body: 'Identify liver disease risk earlier with AI analysis of multimodal patient data.' },
    { icon: 'data-pie.png', title: 'Accurate Prognosis', body: 'Predict disease progression with precision models trained on omics data.' },
    { icon: 'health-heart.png', title: 'Personalized Care', body: 'Treatment strategies tailored to each patient\u2019s unique clinical profile.' },
    { icon: 'growth.png', title: 'Better Outcomes', body: 'Turn complex medical challenges into measurable paths to recovery.' },
  ];
  return (
    <section style={{ background: 'var(--surface-2)', padding: '88px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 52px' }}>
          <div className="k-overline">The Karyon Platform</div>
          <h2 style={{ margin: '12px 0 14px', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 40, letterSpacing: '-.02em', color: 'var(--fg-1)' }}>
            Precision at every stage of care
          </h2>
          <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: 'var(--fg-2)' }}>
            From the first signal to a personalized plan, our AI integrates seamlessly into the most complex medical challenges.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 22 }}>
          {features.map(f => (
            <article key={f.title} style={{
              background: '#fff', border: '1px solid var(--border-1)', borderRadius: 18,
              padding: 26, boxShadow: 'var(--shadow-sm)', transition: 'transform .2s, box-shadow .2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}>
              <img src={'../../assets/icons/' + f.icon} alt="" style={{ width: 48, height: 48 }} />
              <h3 style={{ margin: '16px 0 8px', fontSize: 18, fontWeight: 700, color: 'var(--fg-1)' }}>{f.title}</h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: 'var(--fg-2)' }}>{f.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
