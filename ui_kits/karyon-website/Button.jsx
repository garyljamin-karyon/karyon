/* Shared Button — Karyon website */
export function Button({ variant = 'primary', children, onClick, size = 'md' }) {
  const base = {
    fontFamily: 'var(--font-sans)', fontWeight: 700, cursor: 'pointer',
    border: 'none', borderRadius: '999px', transition: 'transform .18s, box-shadow .18s, filter .18s',
    display: 'inline-flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap',
    fontSize: size === 'lg' ? '16px' : '14.5px',
    padding: size === 'lg' ? '15px 30px' : '12px 24px',
  };
  const variants = {
    primary:  { background: 'var(--grad-brand)', color: '#fff', boxShadow: 'var(--shadow-brand)' },
    green:    { background: 'var(--k-green)', color: '#063d28', boxShadow: 'var(--shadow-green)' },
    outline:  { background: 'rgba(255,255,255,.0)', color: 'var(--k-royal)', boxShadow: 'inset 0 0 0 1.5px var(--k-royal)' },
    onDark:   { background: '#fff', color: 'var(--k-navy)', boxShadow: 'var(--shadow-sm)' },
    ghostDark:{ background: 'rgba(255,255,255,.08)', color: '#fff', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.35)' },
  };
  const [hover, setHover] = React.useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ ...base, ...variants[variant],
        transform: hover ? 'translateY(-2px)' : 'none',
        filter: hover ? 'brightness(1.05)' : 'none' }}>
      {children}
    </button>
  );
}
