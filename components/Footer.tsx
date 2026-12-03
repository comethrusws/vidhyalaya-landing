import Image from "next/image";
import { Facebook, LinkedIn, YouTube } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { badges, modules, nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo />
            <p>
              An education management information system, built in Kathmandu for Nepali schools and
              colleges.
            </p>

            <a
              className="footer__parent"
              href={site.parent.url}
              target="_blank"
              rel="noopener noreferrer"
              title={site.parent.url}
            >
              <span className="footer__parent-mark">
                <Image
                  src={site.parent.logo}
                  alt={site.parent.name}
                  width={site.parent.logoWidth}
                  height={site.parent.logoHeight}
                />
              </span>
              <span>{site.productLine}</span>
            </a>

            <div className="footer__badges">
              {badges.map((b) => (
                <span className="footer__badge" key={b.key}>
                  <Image src={b.image} alt={b.title} width={b.width} height={b.height} />
                  <em>{b.title}</em>
                </span>
              ))}
            </div>
          </div>

          <div className="footer__col">
            <h4>Platform</h4>
            <ul>
              {modules.slice(0, 6).map((m) => (
                <li key={m.title}>
                  <a href="#features">{m.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4>Company</h4>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4>Contact</h4>
            <address>
              {site.contact.addressLine1}
              <br />
              {site.contact.addressLine2}
              <br />
              {site.contact.addressLine3}
            </address>
            <ul className="footer__contact">
              <li>
                <a href={site.contact.officePhoneHref}>{site.contact.officePhone}</a>
              </li>
              {site.contact.salesPhones.map((p) => (
                <li key={p.href}>
                  <a href={p.href}>{p.number}</a>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} {site.legalName}
          </span>
          <div className="footer__legal">
            <a href="#contact">Privacy</a>
            <a href="#contact">Terms</a>
            <a href="#contact">Data processing</a>
          </div>
          <div className="footer__social">
            <a href={site.socials.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer">
              <Facebook size={15} />
            </a>
            <a href={site.socials.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
              <LinkedIn size={15} />
            </a>
            <a href={site.socials.youtube} aria-label="YouTube" target="_blank" rel="noopener noreferrer">
              <YouTube size={15} />
            </a>
            <span>Made in Nepal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
