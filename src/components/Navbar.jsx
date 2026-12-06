import { useEffect, useState } from 'react';
import { navLinks, profile } from '../data/portfolio';
import ResumeButton from './ResumeButton';
import { MenuIcon, MoonIcon, SunIcon } from './Icons';

export default function Navbar({ active, onToggleTheme }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (e.type === 'keydown' && e.key !== 'Escape') return;
      if (e.type === 'click' && e.target.closest('.menu, #menuBtn')) return;
      setOpen(false);
    };
    document.addEventListener('click', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('click', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  return (
    <nav>
      <div className="wrap">
        <div className="pill">
          <a className="logo" href="#top" aria-label="Home">
            {profile.initials}
          </a>
          <div className="links">
            {navLinks.map((l) => (
              <a key={l.id} className={`l${active === l.id ? ' on' : ''}`} href={`#${l.id}`}>
                {l.label}
              </a>
            ))}
          </div>
          <div className="act">
            <button
              className="ib"
              id="menuBtn"
              type="button"
              aria-label="Jump to section"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen((o) => !o)}
            >
              <MenuIcon />
            </button>
            <button className="ib" id="theme" type="button" aria-label="Switch theme" onClick={onToggleTheme}>
              <SunIcon />
              <MoonIcon />
            </button>
          </div>
        </div>
      </div>
      <div className={`menu${open ? ' open' : ''}`} id="menu" role="navigation" aria-label="Sections" onClick={() => setOpen(false)}>
        {navLinks.map((l) => (
          <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'on' : ''}>
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
