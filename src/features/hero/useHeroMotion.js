import { useEffect, useRef } from 'react';
import useScrollFrame from '@/hooks/useScrollFrame';
import { clamp, hasFinePointer, prefersReducedMotion } from '@/utils';

export default function useHeroMotion() {
  const shellRef = useRef(null), heroRef = useRef(null);
  const m = useRef({ x: 0, y: 0, cx: 0, cy: 0, frame: 0 });
  useScrollFrame(() => {
    if (prefersReducedMotion()) return;
    const shell = shellRef.current, hero = heroRef.current;
    const p = clamp(-shell.getBoundingClientRect().top / Math.max(1, shell.offsetHeight - hero.offsetHeight));
    hero.style.setProperty('--zoom', 1.05 + p * 0.19);
    hero.style.setProperty('--camera', `${p * 28}px`);
    hero.style.setProperty('--p', p);
  });
  const tick = () => {
    const s = m.current;
    s.cx += (s.x - s.cx) * 0.1; s.cy += (s.y - s.cy) * 0.1;
    heroRef.current?.style.setProperty('--mxh', `${s.cx}px`);
    heroRef.current?.style.setProperty('--myh', `${s.cy}px`);
    s.frame = Math.abs(s.x - s.cx) + Math.abs(s.y - s.cy) > 0.1 ? requestAnimationFrame(tick) : 0;
  };
  const aim = (x, y) => { Object.assign(m.current, { x, y }); m.current.frame ||= requestAnimationFrame(tick); };
  useEffect(() => () => { cancelAnimationFrame(m.current.frame); m.current.frame = 0; }, []);
  const handlers = {
    onPointerMove(e) {
      if (!hasFinePointer()) return;
      const r = e.currentTarget.getBoundingClientRect();
      aim((0.5 - (e.clientX - r.left) / r.width) * 45, (0.5 - (e.clientY - r.top) / r.height) * 27);
    },
    onPointerLeave: () => aim(0, 0),
  };
  return { shellRef, heroRef, handlers };
}
