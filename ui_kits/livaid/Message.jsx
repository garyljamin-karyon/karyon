import { Mascot } from './Mascot.jsx';
/* Message bubbles + greeting banner */
export function Message({ role, children }) {
  const isUser = role === 'user';
  return (
    <div style={{
      display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 22,
      flexDirection: isUser ? 'row-reverse' : 'row',
    }}>
      {isUser
        ? <span style={{
            width: 36, height: 36, borderRadius: '50%', flex: '0 0 auto',
            background: 'var(--surface-3)', display: 'inline-flex', alignItems: 'center',
            justifyContent: 'center', color: 'var(--fg-3)',
          }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </span>
        : <Mascot size={36} />}
      <div style={{
        maxWidth: '72%', padding: '13px 17px', borderRadius: 16, fontSize: 14.5, lineHeight: 1.6,
        background: isUser ? 'var(--grad-brand)' : '#fff',
        color: isUser ? '#fff' : 'var(--fg-1)',
        border: isUser ? 'none' : '1px solid var(--border-1)',
        boxShadow: isUser ? 'var(--shadow-brand)' : 'var(--shadow-xs)',
        borderTopRightRadius: isUser ? 4 : 16,
        borderTopLeftRadius: isUser ? 16 : 4,
      }}>
        {children}
      </div>
    </div>
  );
}

export function Greeting({ text }) {
  return (
    <div style={{ textAlign: 'center', margin: '8px 0 30px' }}>
      <div style={{
        fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-.01em',
        color: 'var(--k-royal)', marginBottom: 14,
      }}>“{text}”</div>
      <Mascot size={48} glow />
    </div>
  );
}

export function TypingDots() {
  return (
    <div style={{ display: 'flex', gap: 5, alignItems: 'center', padding: '3px 2px' }}>
      {[0, 1, 2].map(i => (
        <span key={i} style={{
          width: 7, height: 7, borderRadius: '50%', background: 'var(--k-blue)',
          animation: `livaidBounce 1.2s ${i * 0.18}s infinite ease-in-out`,
        }}></span>
      ))}
    </div>
  );
}

