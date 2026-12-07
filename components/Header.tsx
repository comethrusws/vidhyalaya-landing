"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { Close, Menu, Phone, Arrow } from "@/components/Icons";
import { Logo } from "@/components/Logo";

export function Header() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header${stuck ? " is-stuck" : ""}`}>
      <div className="wrap header__inner">
        <a href="#top" aria-label={`${site.productLine} home`} className="header__brand">
          <Logo />
          <span className="header__company">{site.companyLine}</span>
        </a>

        <nav className="nav" aria-label="Primary">
          {nav.map((item) => (
            <a key={item.href} className="nav__link" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <a className="header__phone" href={site.contact.salesPhones[0].href}>
            <Phone size={14} />
            {site.contact.salesPhones[0].display}
          </a>
          <a className="btn btn--ink btn--sm" href="#contact">
            Book a demo
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      <div className="mobile-nav" id="mobile-nav" data-open={open}>
        {nav.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
        <a href={site.contact.salesPhones[0].href} onClick={() => setOpen(false)}>
          Call {site.contact.salesPhones[0].display}
        </a>
        <a className="btn btn--ink btn--block" href="#contact" onClick={() => setOpen(false)}>
          Book a free demo <Arrow size={15} />
        </a>
      </div>
    </header>
  );
}
