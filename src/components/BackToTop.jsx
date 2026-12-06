import { useState } from 'react';
import useRafScroll from '../hooks/useRafScroll';
import { ArrowUpIcon } from './Icons';

export default function BackToTop() {
  const [show, setShow] = useState(false);
  useRafScroll(() => setShow(scrollY > 500));
  const goTop = () =>
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  return (
    <button id="top-btn" className={show ? 'show' : ''} onClick={goTop} aria-label="Back to top" type="button">
      <ArrowUpIcon />
    </button>
  );
}
