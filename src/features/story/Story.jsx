import { Fragment, useRef } from 'react';
import { Label } from '@/components/ui';
import useScrollFrame from '@/hooks/useScrollFrame';
import { asset, clamp, prefersReducedMotion } from '@/utils';
const lines = [['THE', 'BEST'], ['STORIES', 'BEGIN'], ['WITH', 'A', 'DETOUR.']];

export default function Story() {
  const section = useRef(null), road = useRef(null);
  useScrollFrame(() => {
    if (prefersReducedMotion()) return;
    const sp = clamp((innerHeight * 0.98 - section.current.getBoundingClientRect().top) / (innerHeight * 0.9));
    section.current.querySelectorAll('.word').forEach((w, i) => {
      const v = clamp(sp * 1.5 - i * 0.085);
      w.style.setProperty('--o', 0.22 + 0.78 * v);
      w.style.setProperty('--dy', `${(1 - v) * 13}px`);
    });
    const rp = clamp((innerHeight - road.current.getBoundingClientRect().top) / (innerHeight * 0.88));
    road.current.style.setProperty('--cut', `${(1 - rp) * 5}%`);
    road.current.style.setProperty('--roadZoom', 1.13 + rp * 0.1);
    road.current.style.setProperty('--s', rp);
  });
  return (
    <section ref={section} id="story" className="story section-padding">
      <div className="wrap">
        <div className="eyeline"><Label dot>How it started</Label><Label>The story</Label></div>
        <div className="story-top">
          <h2 className="story-display" aria-label="The best stories begin with a detour.">
            {lines.map((line, i) => (
              <Fragment key={i}>
                {i > 0 && <br />}
                {line.map((word) => <Fragment key={word}><span className={`word ${i === 2 ? 'lime' : ''}`}>{word}</span>{' '}</Fragment>)}
              </Fragment>
            ))}
          </h2>
          <p className="story-copy reveal">It starts with a little curiosity. One place leads to another, and somewhere along the journey, you discover that the unexpected moments are the ones worth keeping.</p>
        </div>
        <figure ref={road} className="road-frame">
          <img src={asset('road')} alt="An empty, sinuous mountain road between steep rocky slopes" loading="lazy" />
          <div className="route-line" aria-hidden="true" />
          <figcaption className="road-caption"><strong>Not everything needs to go according to plan.</strong><a className="label" target='_blank' href='https://en.wikipedia.org/wiki/Nathu_La'>Take the scenic route ↗</a></figcaption>
        </figure>
      </div>
    </section>
  );
}
