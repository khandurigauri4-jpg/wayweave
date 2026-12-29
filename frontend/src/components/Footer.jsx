import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link to="/" className="brand footer-brand"><span className="brand-mark" aria-hidden="true">W</span><span>wayweave</span></Link>
        <p>Making campus journeys more accessible, one route at a time.</p>
        <span className="footer-copy">© {new Date().getFullYear()} WayWeave</span>
      </div>
    </footer>
  );
}
