import { useRef, useState } from 'react';
import useScrollFrame from '@/hooks/useScrollFrame';
import { clamp, prefersReducedMotion } from '@/utils';
const isNatural = () => matchMedia('(max-width: 800px)').matches || prefersReducedMotion();

/** Desktop: vertical scroll drives the track. Mobile: native swipe. */
export default function useGallery(count) {
  const shell = useRef(null), sticky = useRef(null), win = useRef(null), track = useRef(null), meter = useRef(null);
  const [progress, setProgress] = useState(0);
  const headerHeight = () => document.querySelector('.header').offsetHeight;
  const maxShift = () => Math.max(0, track.current.scrollWidth - win.current.clientWidth);
  const travel = () => shell.current.offsetHeight - sticky.current.offsetHeight;

  const update = () => {
    const natural = isNatural();
    const p = clamp(natural
      ? (maxShift() ? win.current.scrollLeft / maxShift() : 0)
      : (headerHeight() - shell.current.getBoundingClientRect().top) / Math.max(1, travel()));
    track.current.style.setProperty('--tx', `${-p * maxShift()}px`);
    meter.current.style.setProperty('--gprogress', ((p * (count - 1) + 1) / count).toFixed(3));
    setProgress(p);
  };
  useScrollFrame(update);

  const index = Math.round(progress * (count - 1));
  const goTo = (i) => {
    const p = clamp(i, 0, count - 1) / (count - 1);
    const behavior = prefersReducedMotion() ? 'auto' : 'smooth';
    if (isNatural()) win.current.scrollTo({ left: maxShift() * p, behavior });
    else scrollTo({ top: shell.current.getBoundingClientRect().top + scrollY - headerHeight() + travel() * p, behavior });
  };
  const onScroll = () => isNatural() && update();
  return { refs: { shell, sticky, win, track, meter }, progress, index, goTo, onScroll };
}
