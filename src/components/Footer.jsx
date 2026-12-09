import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-copy">&copy; {year} Sangeetha M. All rights reserved.</p>
        <div className="footer-links">
          <Link className="footer-link" to="/">Home</Link>
          <Link className="footer-link" to="/projects">Projects &amp; About</Link>
          <Link className="footer-link" to="/contact">Contact</Link>
          <a className="footer-link" href="mailto:sangeetha200620@yahoo.co.in">Email</a>
          <a className="footer-link" href="https://github.com/SangeeMay" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="footer-link" href="https://linkedin.com/in/SangeeMay" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}