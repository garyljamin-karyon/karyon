/* LivAid chat — shared bits: mascot avatar + send icon */
export function Mascot({ size = 40, glow = false }) {
  return (
    <span style={{
      width: size, height: size, borderRadius: 12, flex: '0 0 auto',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(40,200,221,.10)',
      boxShadow: glow ? '0 0 0 3px rgba(40,229,147,.25)' : 'none',
    }}>
      <img src="../../assets/logos/livaid-mascot.png" alt="LivAid"
           style={{ width: '78%', height: '78%', objectFit: 'contain' }} />
    </span>
  );
}

export function SendIcon({ color = '#fff' }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}

