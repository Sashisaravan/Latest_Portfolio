import { profile, roles } from '../data/portfolio';
import useTypewriter from '../hooks/useTypewriter';
import ResumeButton from './ResumeButton';

const WAVE = 'M2 8 q 8 -6 16 0' + ' t 16 0'.repeat(17);

export default function Hero() {
  const role = useTypewriter(roles);
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div>
          <span className="status">
            <i />
            Open to work
          </span>
          <h1>
            <span className="hi">Hi, I’m</span>
            <span className="nm">
              {profile.name}
              {/* <svg className="ul" viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true">
                <path d={WAVE} />
              </svg> */}
            </span>
          </h1>
          <p className="role">
            <span>{role}</span>
            <i>.</i>
          </p>
          <p className="lead">
            Product Engineer with <b>3 years of experience</b> developing enterprise applications using <b>React.js</b> and <b>SQL Server</b>, with hands-on experience building AI-powered applications using <b>Python</b>, <b>FastAPI</b> and <b>LLM integrations</b>.
          </p>
          <div className="btns">
            <ResumeButton label="Download resume" />
            <a className="btn" href="#work">
              See my work
            </a>
          </div>
        </div>

        <div className="vis">
          <div className="glow" />
          <div className="ring" />
          <figure className="avatar">
            <div className="pic">
              {profile.photo ? (
                <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
              ) : (
                <div>
                  <b>{profile.initials}</b>
                  <small>Portrait goes here</small>
                </div>
              )}
            </div>
          </figure>
          <div className="badge" aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <defs>
                <path id="badge-path" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
              </defs>
              <text>
                <textPath href="#badge-path">OPEN TO WORK • OPEN TO WORK • </textPath>
              </text>
            </svg>
            <div className="core">✦</div>
          </div>
          <div className="mini t">
            <b>3 years</b>Product engineering
          </div>
          {/* <div className="mini">
    <b>{profile.company}</b>
    {profile.companyRole}
  </div> */}
        </div>
      </div>
    </header>
  );
}
