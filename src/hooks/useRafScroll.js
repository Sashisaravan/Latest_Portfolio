import { useEffect, useRef } from 'react';

// Runs `fn` on scroll/resize, at most once per animation frame, and once on mount.
export default function useRafScroll(fn) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => {
    let queued = false;
    const run = () => {
      queued = false;
      ref.current();
    };
    const on = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(run);
      }
    };
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    run();
    return () => {
      removeEventListener('scroll', on);
      removeEventListener('resize', on);
    };
  }, []);
}
