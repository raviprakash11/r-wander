import { useState } from 'react';
import { heroSlides } from '@/data/content';
import { Label, Arrow } from '@/components/ui';
import { asset, pad } from '@/utils';
import useHeroMotion from './useHeroMotion';

export default function Hero() {
  const [index, setIndex] = useState(0);
  const { shellRef, heroRef, handlers } = useHeroMotion();
  const step = (d) => setIndex((i) => (i + d + heroSlides.length) % heroSlides.length);
  return (
    <section ref={shellRef} id="home" className="hero-shell" aria-label="Introduction">
      <div ref={heroRef} className="hero" {...handlers}>
        <div className="hero-photos">
          {heroSlides.map((s, i) => <img key={s.image} className={`hero-photo ${i === index ? 'active' : ''}`} src={asset(s.image)} alt={s.alt} aria-hidden={i !== index} />)}
        </div>
        <div className="hero-grid" />
        <div className="hero-content">
          <Label dot>Ravi Prakash / Personal travel journal</Label>
          <h1 className="hero-title"><span className="mask-line"><span>GET OUT</span></span><span className="mask-line"><span className="accent" style={{ '--delay': '130ms' }}>THERE.</span></span></h1>
          <div className="hero-row">
            <p className="hero-copy">A life well lived is a life well explored. Follow the roads, the people and the moments in between.</p>
            <a href="#destinations" className="btn">Explore the journal <Arrow /></a>
          </div>
        </div>
        <div className="hero-bottom">
          <a href="#about" className="scroll-link"><span className="scroll-orbit"><span>↓</span></span>Scroll to explore</a>
          <div className="hero-meta">
            <span className="hero-caption" id="hero-caption">{heroSlides[index].caption}</span>
            <span className="hero-index" id="hero-index">{pad(index + 1)} / {pad(heroSlides.length)}</span>
            <div className="hero-actions">
              <button className="round" onClick={() => step(-1)} id="hero-prev" aria-label="Previous hero photograph">←</button>
              <button className="round" onClick={() => step(1)} id="hero-next" aria-label="Next hero photograph">→</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
