import { useEffect, useState } from 'react';

export default function useTypewriter(roles) {
  const [text, setText] = useState(roles[0]);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let ri = 0;
    let ci = roles[0].length;
    let deleting = true;
    let timer;
    const tick = () => {
      let delay;
      if (deleting) {
        ci--;
        delay = 35;
        if (ci <= 0) {
          deleting = false;
          ri = (ri + 1) % roles.length;
          ci = 0;
          delay = 250;
        }
      } else {
        ci++;
        delay = 75;
        if (ci >= roles[ri].length) {
          deleting = true;
          delay = 1700;
        }
      }
      setText(roles[ri].slice(0, ci));
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 1700);
    return () => clearTimeout(timer);
  }, [roles]);
  return text;
}
