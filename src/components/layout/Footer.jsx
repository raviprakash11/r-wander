import { useRef } from 'react';
import useScrollFrame from '@/hooks/useScrollFrame';
import { clamp, prefersReducedMotion } from '@/utils';
export default function Footer({ onCredits }) {
  const mark = useRef(null);
  useScrollFrame(() => {
    if (prefersReducedMotion()) return;
    const el = mark.current;
    const p = clamp((innerHeight - el.getBoundingClientRect().top) / (el.offsetHeight + innerHeight * 0.25));
    el.style.setProperty('--footer-rot', `${(1 - p) * -13}deg`);
  });
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div><strong>Go beyond the familiar.</strong><p>Ravi Prakash · Personal travel journal</p></div>
          <div className="footer-nav"><a href="#about">About</a><a href="#destinations">Journal</a><a href="#community">Join me</a><a href="#home" className="round" aria-label="Back to top">↑</a></div>
        </div>
        <div ref={mark} className="footer-wordmark" aria-hidden="true">R / WANDER</div>
        <div className="footer-meta"><span>© 2026 Ravi Prakash</span><button className="credits-trigger" onClick={onCredits}>Photography & design credits</button><a href="#home">Back to top ↑</a></div>
      </div>
    </footer>
  );
}
