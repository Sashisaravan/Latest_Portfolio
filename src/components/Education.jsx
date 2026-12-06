import { certifications, education } from '../data/portfolio';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section id="edu">
      <div className="wrap">
        <SectionHeading title="Education" sub="Degrees and certifications." />
        <div className="edu">
          {education.map((e) => (
            <div className="card" key={e.degree}>
              <h3>{e.degree}</h3>
              <p>
                {e.school} · {e.years}
                <br />
                CGPA {e.cgpa}
              </p>
            </div>
          ))}
        </div>
        <ul className="cert">
          {certifications.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
