import { highlights } from '../data/portfolio';
import SectionHeading from './SectionHeading';

export default function Highlights() {
  return (
    <section id="built">
      <div className="wrap">
        <SectionHeading title="Highlights" sub="Selected work from the HR Product." />
        <div className="grid">
          {highlights.map((h) => (
            <div className="card" key={h.title}>
              <div className="big">{h.big}</div>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
