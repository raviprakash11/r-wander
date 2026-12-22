import { useRef } from 'react';
import { Label, Arrow } from '@/components/ui';
import useScrollFrame from '@/hooks/useScrollFrame';
import { asset, viewProgress, prefersReducedMotion } from '@/utils';
export default function NextTrip() {
  const frame = useRef(null);
  useScrollFrame(() => !prefersReducedMotion() && frame.current.style.setProperty('--nextZoom', 1.16 - viewProgress(frame.current) * 0.12));
  return (
    <section id="next" className="next">
      <div ref={frame} className="next-frame">
        <img src={asset('mustang')} alt="Dramatic red and ochre cliffs, rugged Himalayan mountains, and ancient Tibetan-style villages scattered across the arid landscapes of Upper Mustang" loading="lazy" />
        <div className="next-top"><span className="label"><span className="dot" />Next place to visit</span><span className="label status">Planning stage</span></div>
        <div className="next-main">
          <div className="reveal"><Label>The next adventure / Nepal</Label><h2>MUSTANG.</h2></div>
          <div className="next-info reveal" style={{ '--delay': '120ms' }}>
            <p>Endless winding roads, breathtaking Himalayan peaks, and vast open landscapes stretching across the rugged terrain of Mustang, Nepal.</p>
            <a href="#community" className="btn">Come along <Arrow /></a>
            <div className="trip-details">Road trip · Dates to be decided</div>
          </div>
        </div>
      </div>
    </section>
  );
}
