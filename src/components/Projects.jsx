import { projects } from '../data/portfolio';
import SectionHeading from './SectionHeading';
import { DocIcon, LayoutIcon, BotIcon } from './Icons';

const icons = { doc: DocIcon, layout: LayoutIcon, bot: BotIcon };

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <SectionHeading title="Projects" sub="Things I built outside of work." />
        <div className="proj">
          {projects.map((p) => {
            const Icon = icons[p.icon];
            return (
              <div className="card" key={p.title}>
                <div className="pi">
                  {Icon && <Icon />}
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="chips">
                  {p.tags.map((t) => (
                    <span className="chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
