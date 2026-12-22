import { useEffect, useRef } from 'react';
import createGlobe from './createGlobe';
export default function Globe() {
  const stage = useRef(null), canvas = useRef(null);
  useEffect(() => createGlobe(stage.current, canvas.current), []);
  return (
    <div ref={stage} className="globe-stage reveal" style={{ '--delay': '130ms' }}>
      <canvas ref={canvas} id="globe" aria-hidden="true" />
      <p className="globe-caption">Move your cursor to explore the 3D sphere</p>
    </div>
  );
}
