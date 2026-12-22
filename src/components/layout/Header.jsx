import { useEffect, useState } from 'react';
import { navLinks } from '@/data/content';
import useScrollFrame from '@/hooks/useScrollFrame';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  useScrollFrame(() => {
    let current = 'home';
    document.querySelectorAll('main section[id]').forEach((s) => {
      if (s.getBoundingClientRect().top <= innerHeight * 0.37) current = s.id;
    });
    setActive(current);
  });
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
  return (
    <header className="header">
      <a className="brand" href="#home" aria-label="R / WANDER home">R <span aria-hidden="true" style={{ color: 'var(--lime)', padding: '0 3px' }}>/</span> WANDER</a>
      <nav id="nav" className={`nav ${open ? 'open' : ''}`} aria-label="Main navigation">
        {navLinks.map(({ id, label }) => (
          <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
      <a href="#community" className="header-cta">Travel with me ↗</a>
      <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    </header>
  );
}
