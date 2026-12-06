import { footerStack, navLinks, profile } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="fg">
          <div className="fb">
            <a className="logo" href="#top" aria-label="Back to top">
              {profile.initials}
            </a>
            <h3>{profile.name}</h3>
<p>Product Engineer building scalable web applications and delivering impactful software solutions at {profile.company}.</p>
            <span className="status">
              <i />
              Open to work
            </span>
          </div>
          <div className="fc">
            <h4>Explore</h4>
            {navLinks
              .filter((l) => !['top', 'contact'].includes(l.id))
              .map((l) => (
                <a key={l.id} href={`#${l.id}`}>
                  {l.label}
                </a>
              ))}
          </div>
          <div className="fc">
            <h4>Stack</h4>
            {footerStack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <div className="fc">
            <h4>Contact</h4>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
            <span>{profile.location}</span>
          </div>
        </div>
        <div className="word" aria-hidden="true">
          Sashi Saravan
        </div>
        <div className="fbar">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>{profile.location}</span>
          {/* <a href="#top">Back to top ↑</a> */}
        </div>
      </div>
    </footer>
  );
}
