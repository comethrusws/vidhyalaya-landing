import Link from "next/link";
import Image from "next/image";
import {
  Clock,
  Facebook,
  Instagram,
  Mail,
  Phone,
  TikTok,
  YouTube,
} from "@/components/Icons";
import { badges, onPageLinks, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <Link href="/" className="footer__logo">
            {site.name}
          </Link>
          <p className="footer__desc">
            {site.name} is a school management system and EMIS software for
            Nepal, by {site.legalName}.
          </p>
          <p className="footer__desc footer__desc--ne" lang="ne">
            विद्यालय व्यवस्थापन सफ्टवेयर, नेपालमा बनेको।
          </p>
          <div className="footer__socials">
            <a
              href={site.socials.facebook}
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Facebook size={16} />
            </a>
            <a
              href={site.socials.instagram}
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={16} />
            </a>
            <a
              href={site.socials.tiktok}
              aria-label="TikTok"
              target="_blank"
              rel="noopener noreferrer"
            >
              <TikTok size={16} />
            </a>
            <a
              href={site.socials.youtube}
              aria-label="YouTube"
              target="_blank"
              rel="noopener noreferrer"
            >
              <YouTube size={16} />
            </a>
          </div>
        </div>

        <nav className="footer__col" aria-label="Footer">
          <h4>On this page</h4>
          <ul>
            {onPageLinks.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h4>Contact</h4>
          <ul className="footer__contact">
            <li>
              <a href={`mailto:${site.contact.email}`}>
                <Mail size={13} />
                {site.contact.email}
              </a>
            </li>
            <li>
              <a href={site.contact.salesPhones[0].href}>
                <Phone size={13} />
                {site.contact.salesPhones[0].display}
              </a>
            </li>
            <li>
              <span>
                <Clock size={13} />
                {site.contact.hours}
              </span>
            </li>
          </ul>
        </div>

        <div className="footer__col footer__badges">
          <h4>Certifications</h4>
          <div className="footer__badge-row">
            {badges.map((b) => (
              <Image
                key={b.key}
                src={b.image}
                alt={b.title}
                width={b.width}
                height={b.height}
                className="footer__badge"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="wrap footer__bottom-inner">
          <p>
            A{" "}
            <a
              href={site.parent.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src={site.parent.logo}
                alt={site.parent.name}
                width={site.parent.logoWidth}
                height={site.parent.logoHeight}
                className="footer__parent-logo"
              />
            </a>{" "}
            Company
          </p>
          <p>
            &copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p>Made in Nepal</p>
        </div>
      </div>
    </footer>
  );
}
