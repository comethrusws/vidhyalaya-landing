import Image from "next/image";
import { heroImage, nepali } from "@/lib/site";
import { Arrow } from "@/components/Icons";

export function Hero() {
  return (
    <section data-reveal className="hero" id="top">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="hero__kicker">
            <span className="tagline-dot" />
            Education management, made in Nepal
          </p>

          <h1 className="hero__title hero__title--ne" lang="ne">
            {nepali.heroTitle}
            <span className="hero__h1-en" lang="en">
              School management system and EMIS software for Nepal
            </span>
          </h1>

          <p className="hero__lede">
            Admissions, attendance, fees, exams, payroll and CEHRD reporting in
            one school management system, free for schools and colleges across
            Nepal.
          </p>

          <div className="hero__cta">
            <a className="btn btn--ink" href="#contact">
              Book a free demo <Arrow size={15} />
            </a>
            <a className="btn btn--line" href="#product">
              See it working
            </a>
          </div>

          <p className="hero__micro">30 minutes · On site or online · In Nepali</p>
        </div>

        <div className="hero__shot">
          <Image
            src={heroImage.image}
            alt={heroImage.alt}
            width={heroImage.width}
            height={heroImage.height}
            priority
            sizes="(max-width: 960px) 92vw, 560px"
            className="hero__img"
          />
        </div>
      </div>
    </section>
  );
}
