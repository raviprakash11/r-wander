import useTilt from '@/hooks/useTilt';
import { Label } from '@/components/ui';
import { asset, hasFinePointer } from '@/utils';
export default function GalleryCard({ item, onOpen, onCursor, onFocus }) {
  const tilt = useTilt(6);
  return (
    <button
      className="gallery-card tilt" aria-label={`Open ${item.title} journal entry`}
      onClick={() => { onCursor(false); onOpen(item); }}
      onFocus={(e) => e.currentTarget.matches(':focus-visible') && onFocus()}
      onPointerEnter={() => hasFinePointer() && onCursor(true)}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={(e) => { tilt.onPointerLeave(e); onCursor(false); }}
    >
      <div className="media"><img src={asset(item.id)} alt={item.alt} loading="lazy" /></div>
      <div className="card-title"><Label dot>{item.tag}</Label><h3>{item.title}</h3><p>{item.line}</p></div>
      <span className="card-go">↗</span><span className="sheen" />
    </button>
  );
}
