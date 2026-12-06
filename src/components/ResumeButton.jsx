import { profile } from '../data/portfolio';
import { DownloadIcon } from './Icons';

export default function ResumeButton({ label = 'Resume', small = false }) {
  return (
    <a className={`btn p${small ? ' sm' : ''}`} href={profile.resume} download={profile.resumeName}>
      <span className="t">{label}</span>
      <DownloadIcon />
    </a>
  );
}
