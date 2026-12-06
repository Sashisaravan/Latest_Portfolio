import { useRef } from 'react';
import { experience } from '../data/portfolio';
import useRafScroll from '../hooks/useRafScroll';
import SectionHeading from './SectionHeading';

export default function Experience() {
  const tl = useRef(null);
  const fill = useRef(null);
  const dot = useRef(null);

  // Moves the progress line + dot with scroll and highlights the role at mid-screen.
  useRafScroll(() => {
    const el = tl.current;
    if (!el) return;
    const mid = innerHeight * 0.5;
    const r = el.getBoundingClientRect();
    const railH = Math.max(1, r.height - 12);
    const px = Math.min(1, Math.max(0, (mid - r.top - 6) / railH)) * railH;
    fill.current.style.height = `${px}px`;
    dot.current.style.transform = `translateY(${px}px)`;
    const jobs = el.querySelectorAll('.job');
    let act = 0;
    jobs.forEach((j, i) => {
      const t = j.getBoundingClientRect().top;
      j.classList.toggle('passed', t + 6 <= mid);
      if (t <= mid) act = i;
    });
    jobs.forEach((j, i) => j.classList.toggle('active', i === act));
  });

  return (
    <section id="work">
      <div className="wrap">
        <SectionHeading title="Experience" sub="Joined Chillsoft.io as an intern and moved into a full-time engineering role." />
        <div className="tl" ref={tl}>
          <div className="rail">
            <i id="fill" ref={fill} />
            <b id="dot" ref={dot} />
          </div>
          {experience.map((job) => (
            <div className="job" key={job.title}>
              <h3>{job.title}</h3>
              <div className="m">{job.meta}</div>
              <ul>
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
