import { skills } from '../data/portfolio';
import SectionHeading from './SectionHeading';

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <SectionHeading title="Skills" sub="Tools I use day to day." />
        <div>
          {skills.map((s) => (
            <div className="sk" key={s.group}>
              <b>{s.group}</b>
              <div className="chips">
                {s.items.map((i) => (
                  <span className="chip" key={i}>
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
