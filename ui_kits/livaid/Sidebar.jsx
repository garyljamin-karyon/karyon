/* Sidebar — query history, directory path, uploaded files */
export function Sidebar() {
  const history = [
    'Liver fibrosis stage from F4-8821 panel',
    'Compare ALT/AST trend over 6 months',
    'MELD score interpretation for Pat_4335',
    'Summarize biopsy findings',
  ];
  const files = [
    { name: 'Pat_433577_liver_analysis_data.pdf', kind: 'pdf' },
    { name: 'Additional_data.xls', kind: 'xls' },
  ];
  return (
    <aside style={{
      width: 280, flex: '0 0 280px', background: '#fff', borderRight: '1px solid var(--border-1)',
      display: 'flex', flexDirection: 'column', height: '100%',
    }}>
      <div style={{ padding: '20px 20px 14px', borderBottom: '1px solid var(--border-1)' }}>
        <img src="../../assets/logos/livaid-logo.png" alt="LivAid" style={{ height: 30 }} />
      </div>

      <div style={{ padding: '16px 16px 8px' }}>
        <button style={{
          width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          padding: '11px 14px', borderRadius: 10, border: 'none', cursor: 'pointer',
          background: 'var(--grad-brand)', color: '#fff', fontFamily: 'var(--font-sans)',
          fontWeight: 700, fontSize: 14, boxShadow: 'var(--shadow-sm)',
        }}>+ New Query</button>
      </div>

      <div style={{ padding: '12px 20px 6px', fontSize: 11, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--fg-3)' }}>Query History</div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 12px' }}>
        {history.map((h, i) => (
          <div key={i} style={{
            padding: '10px 12px', borderRadius: 8, fontSize: 13, lineHeight: 1.4, color: 'var(--fg-2)',
            cursor: 'pointer', marginBottom: 2,
            background: i === 0 ? 'rgba(40,101,221,.08)' : 'transparent',
            fontWeight: i === 0 ? 600 : 400,
          }}
            onMouseEnter={e => { if (i !== 0) e.currentTarget.style.background = 'var(--surface-3)'; }}
            onMouseLeave={e => { if (i !== 0) e.currentTarget.style.background = 'transparent'; }}>
            {h}
          </div>
        ))}
      </div>

      <div style={{ borderTop: '1px solid var(--border-1)', padding: 14 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderRadius: 8,
          background: 'var(--k-royal)', color: '#fff', fontSize: 12.5, fontWeight: 600, marginBottom: 12,
        }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: .9 }}>
            <path d="M4 20h16a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1h-7.5L10 4H4a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1Z" />
          </svg>
          Enter Directory Path
        </div>
        {files.map(f => (
          <div key={f.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 4px', fontSize: 12.5, color: 'var(--fg-2)' }}>
            <span style={{
              width: 26, height: 26, borderRadius: 6, flex: '0 0 auto', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              background: f.kind === 'pdf' ? 'rgba(224,85,107,.14)' : 'rgba(17,158,99,.14)',
              color: f.kind === 'pdf' ? '#e0556b' : '#119e63', fontSize: 9, fontWeight: 800,
            }}>{f.kind.toUpperCase()}</span>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{f.name}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
