import { Facebook, LinkedIn, YouTube } from "@/components/Icons";
import { modules, nav, site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-new">
      <div className="footer-new__container">
        {/* Brand and description */}
        <div className="footer-new__brand">
          <div className="footer-new__tagline">
            <span className="footer-new__highlight">Nepal's EMIS</span>{" "}
            <span className="footer-new__tagline-text">
              for modern schools<br />and colleges.
            </span>
          </div>
          
          <p className="footer-new__description">
            Admissions, attendance, fees, exams, payroll and government reporting — 
            built in Kathmandu for Nepali education.
          </p>

          {/* Status indicator */}
          <div className="footer-new__status">
            <span className="footer-new__status-dot" aria-hidden="true" />
            All systems operational
          </div>

          {/* Social links */}
          <div className="footer-new__social">
            <span className="footer-new__social-label">Follow us on</span>
            <a href={site.socials.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer">
              <Facebook size={16} />
            </a>
            <a href={site.socials.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
              <LinkedIn size={16} />
            </a>
            <a href={site.socials.youtube} aria-label="YouTube" target="_blank" rel="noopener noreferrer">
              <YouTube size={16} />
            </a>
          </div>
        </div>

        {/* Navigation columns */}
        <nav className="footer-new__nav" aria-label="Footer navigation">
          <div className="footer-new__col">
            <h4 className="footer-new__col-title">Company</h4>
            <ul className="footer-new__links">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
              <li><a href={site.parent.url} target="_blank" rel="noopener noreferrer">About Stratigo</a></li>
            </ul>
          </div>

          <div className="footer-new__col">
            <h4 className="footer-new__col-title">Resources</h4>
            <ul className="footer-new__links">
              {modules.slice(0, 4).map((m) => (
                <li key={m.title}>
                  <a href="#features">{m.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-new__col">
            <h4 className="footer-new__col-title">Legal</h4>
            <ul className="footer-new__links">
              <li><a href="#contact">Terms of Service</a></li>
              <li><a href="#contact">Privacy Policy</a></li>
            </ul>
          </div>

          <div className="footer-new__col">
            <h4 className="footer-new__col-title">Contact</h4>
            <ul className="footer-new__links">
              <li><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></li>
              <li><a href={site.contact.officePhoneHref}>{site.contact.officePhone}</a></li>
              <li><span>{site.legalName}</span></li>
            </ul>
          </div>
        </nav>
      </div>

      {/* Bottom bar */}
      <div className="footer-new__bottom">
        <span className="footer-new__copyright">
          © {year} {site.legalName}
        </span>
        <a href="#contact" className="footer-new__cta">
          Book a demo
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path d="M1 9L9 1M9 1H1M9 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>

      {/* Large wordmark background */}
      <div className="footer-new__wordmark" aria-hidden="true">
        vidhyalaya
      </div>
    </footer>
  );
}
