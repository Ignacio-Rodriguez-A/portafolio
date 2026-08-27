import { profile } from '../data/content.js';

export default function Footer() {
  return (
    <div className="wrap">
      <footer className="site-footer">
        <span className="mono-sm">© {new Date().getFullYear()} {profile.fullName}</span>
        <span className="mono-sm">React · Vite · {profile.location}</span>
      </footer>
    </div>
  );
}
