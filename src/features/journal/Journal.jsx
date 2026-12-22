import { useState } from 'react';
import { destinations } from '@/data/content';
import { Label } from '@/components/ui';
import { pad } from '@/utils';
import useGallery from './useGallery';
import GalleryCard from './GalleryCard';
import DestinationDialog from './DestinationDialog';

export default function Journal({ onCursor }) {
  const [selected, setSelected] = useState(null);
  const { refs, progress, index, goTo, onScroll } = useGallery(destinations.length);
  return (
    <section id="destinations" className="journal">
      <div ref={refs.shell} className="gallery-shell">
        <div ref={refs.sticky} className="gallery-sticky">
          <div className="wrap">
            <div className="eyeline"><Label dot className="dark">Where I've been</Label><Label>Sample journal entries</Label></div>
            <div className="gallery-head">
              <h2>PLACES<br />THAT STAY.</h2>
              <p className="gallery-description">A collection of landscapes, cultures and places to revisit. Browse the journal by destination.</p>
            </div>
          </div>
          <div ref={refs.win} className="gallery-window" id="gallery-window" onScroll={onScroll}>
            <div ref={refs.track} className="gallery-track">
              {destinations.map((d, i) => <GalleryCard key={d.id} item={d} onOpen={setSelected} onCursor={onCursor} onFocus={() => i !== index && goTo(i)} />)}
            </div>
          </div>
          <div className="wrap gallery-footer">
            <div className="gallery-status" aria-live="polite"><span id="gallery-index">{pad(index + 1)} / {pad(destinations.length)}</span><div ref={refs.meter} className="gallery-meter" aria-hidden="true" /></div>
            <div className="gallery-controls">
              <button id="gallery-prev" className="round" disabled={progress <= 0.025} onClick={() => goTo(index - 1)} aria-label="Previous destination">←</button>
              <button id="gallery-next" className="round" disabled={progress >= 0.975} onClick={() => goTo(index + 1)} aria-label="Next destination">→</button>
            </div>
          </div>
        </div>
      </div>
      <DestinationDialog item={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
