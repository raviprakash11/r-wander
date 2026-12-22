import { useRef } from 'react';
import useScrollFrame from '@/hooks/useScrollFrame';
import { clamp } from '@/utils';
export default function ProgressBar() {
  const ref = useRef(null);
  useScrollFrame(() => {
    const total = document.documentElement.scrollHeight - innerHeight;
    ref.current.style.transform = `scaleX(${clamp(scrollY / Math.max(1, total))})`;
  });
  return <div ref={ref} className="progress" aria-hidden="true" />;
}
