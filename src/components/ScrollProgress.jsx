import { useRef } from 'react';
import useRafScroll from '../hooks/useRafScroll';

export default function ScrollProgress() {
  const bar = useRef(null);
  useRafScroll(() => {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    bar.current.style.transform = `scaleX(${Math.min(1, (scrollY || 0) / max)})`;
  });
  return (
    <div id="progress" aria-hidden="true">
      <div id="bar" ref={bar} />
    </div>
  );
}
