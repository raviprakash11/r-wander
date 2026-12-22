import { useEffect, useRef } from 'react';
import { hasFinePointer } from '@/utils';
export default function Cursor({ visible }) {
  const ref = useRef(null);
  useEffect(() => {
    let frame = 0, x = 0, y = 0, tx = 0, ty = 0;
    const tick = () => {
      x += (tx - x) * 0.22; y += (ty - y) * 0.22;
      Object.assign(ref.current.style, { left: `${x}px`, top: `${y}px` });
      frame = Math.abs(x - tx) + Math.abs(y - ty) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e) => {
      if (!hasFinePointer()) return;
      tx = e.clientX; ty = e.clientY;
      frame ||= requestAnimationFrame(tick);
    };
    document.addEventListener('pointermove', move, { passive: true });
    return () => { cancelAnimationFrame(frame); document.removeEventListener('pointermove', move); };
  }, []);
  return <div ref={ref} className={`cursor ${visible ? 'show' : ''}`} aria-hidden="true">VIEW ↗</div>;
}
