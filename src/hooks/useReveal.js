import { useEffect } from 'react';
import { prefersReducedMotion } from '@/utils';
export default function useReveal() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add('motion');
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('on');
      io.unobserve(e.target);
    }), { threshold: 0.09 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
