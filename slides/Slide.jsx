/* Shared slide frame — 1280×720 */
export function Slide({ children, bg = '#fff', label }) {
  return (
    <div data-screen-label={label} style={{
      width: 1280, height: 720, position: 'relative', overflow: 'hidden',
      background: bg, fontFamily: 'var(--font-sans)', flex: '0 0 auto',
    }}>
      {children}
    </div>
  );
}
