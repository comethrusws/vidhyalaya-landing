import { heroStats, nepali, site } from "@/lib/site";
import { Arrow } from "@/components/Icons";
import { Squiggle } from "@/components/Art";
import { AppMock, BrowserFrame } from "@/components/AppMock";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="hero__kicker">
            <span className="tagline-dot" />
            Education management, made in Nepal
          </p>

          <h1 className="hero__title">
            Run the whole school
            <br />
            from <span className="marked">one screen<Squiggle /></span>
          </h1>

          <p className="hero__ne hero__ne--title" lang="ne">
            {nepali.heroTitle}
          </p>

          <p className="hero__lede">
            One school management system for admissions, attendance, fees, exams and reporting.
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
          <BrowserFrame>
            <AppMock screen="dashboard" />
          </BrowserFrame>
          <p className="hero__caption">Live dashboard · Himalayan Academy, Kathmandu</p>
        </div>
      </div>

      <div className="wrap">
        <dl className="hero__stats">
          {heroStats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
          <div>
            <dt>Certified</dt>
            <dd>ISO 27701</dd>
          </div>
        </dl>
      </div>

      <p className="sr-only">
        Vidhyalaya school management software for Nepal. {site.tagline}.
      </p>
    </section>
  );
}
