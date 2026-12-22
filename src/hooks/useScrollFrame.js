import { useEffect, useRef } from 'react';
/** Runs the callback once per animation frame on scroll and resize. */
export default function useScrollFrame(callback) {
  const saved = useRef(callback);
  saved.current = callback;
  useEffect(() => {
    let frame = 0;
    const run = () => { frame = 0; saved.current(); };
    const queue = () => { frame ||= requestAnimationFrame(run); };
    queue();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
    };
  }, []);
}
