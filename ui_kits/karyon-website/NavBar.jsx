import { Button } from './Button.jsx';
/* NavBar — frosted sticky top nav over content */
export function NavBar({ onNav, active }) {
  const links = ['Platform', 'Science', 'LivAid', 'Team', 'Contact'];
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(255,255,255,.82)', backdropFilter: 'blur(14px)',
      borderBottom: '1px solid var(--border-1)',
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto', padding: '0 32px', height: 72,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <img src="../../assets/logos/karyon-horizontal.png" alt="Karyon.Bio"
             style={{ height: 34, cursor: 'pointer' }} onClick={() => onNav && onNav('home')} />
        <nav style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
          {links.map(l => (
            <a key={l} onClick={() => onNav && onNav(l)}
               style={{
                 fontSize: 14.5, fontWeight: 600, cursor: 'pointer', textDecoration: 'none',
                 color: active === l ? 'var(--k-royal)' : 'var(--fg-2)',
                 transition: 'color .15s',
               }}
               onMouseEnter={e => e.currentTarget.style.color = 'var(--k-royal)'}
               onMouseLeave={e => e.currentTarget.style.color = active === l ? 'var(--k-royal)' : 'var(--fg-2)'}>
              {l}
            </a>
          ))}
          <Button variant="primary">Request a Demo</KButton>
        </nav>
      </div>
    </header>
  );
}
