import { SendIcon } from './Mascot.jsx';
/* Composer — input + send */
export function Composer({ onSend, disabled }) {
  const [val, setVal] = React.useState('');
  const submit = () => {
    const t = val.trim();
    if (!t || disabled) return;
    onSend(t);
    setVal('');
  };
  return (
    <div style={{ padding: '16px 28px 22px', background: 'var(--surface-2)' }}>
      <div style={{
        maxWidth: 760, margin: '0 auto', display: 'flex', alignItems: 'flex-end', gap: 10,
        background: '#fff', border: '1px solid var(--border-2)', borderRadius: 16,
        padding: '8px 8px 8px 18px', boxShadow: 'var(--shadow-sm)',
      }}>
        <textarea
          value={val}
          onChange={e => setVal(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(); } }}
          rows={1}
          placeholder="Ask LivAid about a patient, panel or report…"
          style={{
            flex: 1, border: 'none', outline: 'none', resize: 'none', fontFamily: 'var(--font-sans)',
            fontSize: 14.5, lineHeight: 1.5, color: 'var(--fg-1)', background: 'transparent',
            maxHeight: 120, padding: '8px 0',
          }} />
        <button onClick={submit} aria-label="Send" style={{
          width: 40, height: 40, flex: '0 0 auto', borderRadius: 12, border: 'none',
          cursor: disabled ? 'default' : 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          background: disabled ? 'var(--gray-300)' : 'var(--grad-brand)',
          boxShadow: disabled ? 'none' : 'var(--shadow-brand)', transition: '.18s',
        }}>
          <SendIcon />
        </button>
      </div>
      <div style={{ textAlign: 'center', fontSize: 11.5, color: 'var(--fg-3)', marginTop: 10 }}>
        LivAid™ can make mistakes. Verify clinical decisions with a qualified professional.
      </div>
    </div>
  );
}
