import { useRef } from 'react';
import { Label, Arrow } from '@/components/ui';
import useTilt from '@/hooks/useTilt';
import useScrollFrame from '@/hooks/useScrollFrame';
import { asset, viewProgress, prefersReducedMotion } from '@/utils';

export default function About() {
  const stage = useRef(null);
  const tilt = useTilt(7);
  useScrollFrame(() => !prefersReducedMotion() && stage.current.style.setProperty('--s', viewProgress(stage.current)));
  return (
    <section id="about" className="about section-padding">
      <div className="wrap">
        <div className="eyeline"><Label dot className="dark">Who am I</Label><Label>Based in India</Label></div>
        <div className="about-grid">
          <div ref={stage} className="about-art reveal">
            <div className="photo-back" />
            <figure className="photo-front tilt" {...tilt}>
              <div className="photo-cut"><img src={asset('about-traveller')} alt="Illustrative photograph of a traveller in the Himalayas" loading="lazy" /></div>
              <figcaption className="photo-note">THE WORLD IS WIDE.<br />Illustrative travel photo</figcaption><span className="sheen" />
            </figure>
            <div className="photo-mini"><img src={asset('about-valley')} alt="Hiker looking over a mountain valley" loading="lazy" /></div>
          </div>
          <div className="about-text reveal" style={{ '--delay': '120ms' }}>
            <h2><span className="mask-line"><span>HEY, I'M</span></span><span className="mask-line"><span className="outline" style={{ '--delay': '100ms' }}>RAVI.</span></span></h2>
            <div className="about-role"><span>Software engineer</span><span className="dash" /><span>Curious traveller</span></div>
            <p className="about-copy">I build things with code. I find perspective in the outdoors.</p>
            <p className="about-body">This is a space for the other side of my everyday life — spontaneous detours, unfamiliar places, and the experiences that make the world feel a little bigger.</p>
            <a className="btn dark-btn" href="#story">How it started <Arrow /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
