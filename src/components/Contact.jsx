import { profile } from '../data/portfolio';
import { DownloadIcon, MailIcon, PhoneIcon, WhatsAppIcon } from './Icons';

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <h2 className="big">
          Let’s turn ideas
          <br />
          <span>into interfaces.</span>
        </h2>
        <p className="sub">Open to conversations about frontend and full-stack product roles.</p>
        <div className="tiles">
          <a className="tile" href={`mailto:${profile.email}`}>
            <MailIcon />
            <span>Email</span>
            <small>{profile.email}</small>
          </a>
          <a className="tile" href={`tel:${profile.phoneHref}`}>
            <PhoneIcon />
            <span>Phone</span>
            <small>{profile.phone}</small>
          </a>
          <a className="tile" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            <span>WhatsApp</span>
            <small>Message me</small>
          </a>
          <a className="tile" href={profile.resume} download={profile.resumeName}>
            <DownloadIcon />
            <span>Resume</span>
            <small>Download PDF</small>
          </a>
        </div>
      </div>
    </section>
  );
}
