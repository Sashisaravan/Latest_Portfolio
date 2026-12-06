import { useState } from 'react';
import useRafScroll from './useRafScroll';

// Returns the id of the section currently under the top of the viewport.
export default function useScrollSpy(ids) {
  const [active, setActive] = useState('top');
  useRafScroll(() => {
    let cur = 'top';
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (id !== 'top' && el && el.getBoundingClientRect().top <= 120) cur = id;
    });
    setActive(cur);
  });
  return active;
}
