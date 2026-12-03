import Link from 'next/link';
import Image from 'next/image';
import { Facebook, LinkedIn, YouTube } from "@/components/Icons";
import { badges, modules, nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-hero-background text-foreground py-16">
      <div className="max-w-7xl w-full mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10">
        
        {/* Brand Section */}
        <div className="lg:col-span-2">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="text-2xl font-semibold text-primary">{site.name}</span>
          </Link>
          <p className="mt-4 text-foreground-accent max-w-sm text-[15px] leading-relaxed">
            Nepal's school management software — admissions, attendance, fees, exams, payroll and government reporting in one platform.
          </p>

          {/* Contact Info */}
          <div className="mt-6 space-y-2 text-[14px]">
            <a 
              href={`mailto:${site.contact.email}`} 
              className="block text-foreground-accent hover:text-primary transition-colors"
            >
              Email: {site.contact.email}
            </a>
            <a 
              href={site.contact.officePhoneHref} 
              className="block text-foreground-accent hover:text-primary transition-colors"
            >
              Phone: {site.contact.officePhone}
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 mt-6">
            <a 
              href={site.socials.facebook} 
              aria-label="Facebook" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-foreground-accent/20 flex items-center justify-center text-foreground-accent hover:border-primary hover:text-primary transition-all"
            >
              <Facebook size={16} />
            </a>
            <a 
              href={site.socials.linkedin} 
              aria-label="LinkedIn" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-foreground-accent/20 flex items-center justify-center text-foreground-accent hover:border-primary hover:text-primary transition-all"
            >
              <LinkedIn size={16} />
            </a>
            <a 
              href={site.socials.youtube} 
              aria-label="YouTube" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-foreground-accent/20 flex items-center justify-center text-foreground-accent hover:border-primary hover:text-primary transition-all"
            >
              <YouTube size={16} />
            </a>
          </div>

          {/* Compliance Badges */}
          <div className="flex gap-4 mt-8">
            {badges.map((b) => (
              <div 
                key={b.key} 
                className="flex items-center gap-2.5 px-3 py-2 bg-white rounded-lg border border-gray-200 hover:border-primary/30 transition-colors"
              >
                <Image
                  src={b.image}
                  alt={b.title}
                  width={b.width}
                  height={b.height}
                  className="w-auto h-7 object-contain"
                />
                <span className="text-[10px] text-foreground-accent leading-tight">{b.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div>
          <h4 className="text-base font-semibold mb-4">Features</h4>
          <ul className="text-foreground-accent text-[15px] space-y-2.5">
            {modules.slice(0, 6).map((m) => (
              <li key={m.title}>
                <a href="#features" className="hover:text-primary transition-colors">{m.title}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Solutions */}
        <div>
          <h4 className="text-base font-semibold mb-4">Solutions</h4>
          <ul className="text-foreground-accent text-[15px] space-y-2.5">
            <li><a href="#product" className="hover:text-primary transition-colors">Schools</a></li>
            <li><a href="#product" className="hover:text-primary transition-colors">+2 Colleges</a></li>
            <li><a href="#product" className="hover:text-primary transition-colors">Multi-campus</a></li>
            <li><a href="#compliance" className="hover:text-primary transition-colors">Compliance</a></li>
            <li><a href="#id-cards" className="hover:text-primary transition-colors">ID Cards</a></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-base font-semibold mb-4">Company</h4>
          <ul className="text-foreground-accent text-[15px] space-y-2.5">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-primary transition-colors">{n.label}</a>
              </li>
            ))}
            <li>
              <a href={site.parent.url} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                About Stratigo
              </a>
            </li>
          </ul>
        </div>

        {/* Legal & Resources */}
        <div>
          <h4 className="text-base font-semibold mb-4">Legal</h4>
          <ul className="text-foreground-accent text-[15px] space-y-2.5">
            <li><a href="#contact" className="hover:text-primary transition-colors">Terms of Service</a></li>
            <li><a href="#contact" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            <li><a href="#contact" className="hover:text-primary transition-colors">Data Processing</a></li>
          </ul>
          
          <h4 className="text-base font-semibold mb-4 mt-8">Resources</h4>
          <ul className="text-foreground-accent text-[15px] space-y-2.5">
            <li><a href="#contact" className="hover:text-primary transition-colors">Documentation</a></li>
            <li><a href="#contact" className="hover:text-primary transition-colors">Support</a></li>
            <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-12 pt-8 border-t border-gray-200">
        <div className="max-w-7xl w-full mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Stratigo Attribution */}
          <div className="flex items-center gap-2 text-foreground-accent text-sm">
            <span>A</span>
            <a 
              href={site.parent.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              <Image
                src={site.parent.logo}
                alt={site.parent.name}
                width={site.parent.logoWidth}
                height={site.parent.logoHeight}
                className="w-auto h-5 object-contain"
              />
            </a>
            <span>Company</span>
          </div>

          {/* Copyright */}
          <p className="text-foreground-accent text-sm">
            &copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>

          {/* Made in Nepal */}
          <p className="text-foreground-accent text-sm">
            Made with ❤️ in Nepal
          </p>
        </div>
      </div>
    </footer>
  );
}
