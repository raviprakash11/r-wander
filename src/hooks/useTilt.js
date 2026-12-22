import { clamp, hasFinePointer } from '@/utils';
export default function useTilt(strength = 7) {
  return {
    onPointerMove(e) {
      if (!hasFinePointer()) return;
      const el = e.currentTarget, r = el.getBoundingClientRect();
      const x = clamp((e.clientX - r.left) / r.width), y = clamp((e.clientY - r.top) / r.height);
      el.classList.add('live');
      el.style.setProperty('--rx', `${(0.5 - y) * strength * 2}deg`);
      el.style.setProperty('--ry', `${(x - 0.5) * strength * 2}deg`);
      el.style.setProperty('--mx', `${x * 100}%`);
      el.style.setProperty('--my', `${y * 100}%`);
    },
    onPointerLeave(e) {
      const el = e.currentTarget;
      el.classList.remove('live');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    },
  };
}
