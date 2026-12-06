import { useEffect, useRef } from 'react';

// Small dot that trails the mouse. Native cursor stays visible. Disabled on touch devices.
export default function CustomCursor() {
  const dot = useRef(null);
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const el = dot.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tx = 0, ty = 0, x = 0, y = 0, running = false;
    const loop = () => {
      x += (tx - x) * (reduce ? 1 : 0.22);
      y += (ty - y) * (reduce ? 1 : 0.22);
      el.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1) requestAnimationFrame(loop);
      else running = false;
    };
    const move = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!el.classList.contains('on')) {
        x = tx;
        y = ty;
        el.classList.add('on');
      }
      el.classList.toggle('hov', !!e.target.closest('a,button,.card,.chip'));
      if (!running) {
        running = true;
        requestAnimationFrame(loop);
      }
    };
    const leave = () => el.classList.remove('on');
    addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseleave', leave);
    return () => {
      removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
    };
  }, []);
  return <div id="cur" ref={dot} aria-hidden="true" />;
}
