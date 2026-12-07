import Image from "next/image";
import {
  Arrow,
  BedIcon,
  Bell,
  BookIcon,
  BoxIcon,
  Bus,
  Chart,
  Check,
  Chat,
  Clock,
  Mail,
  People,
  Phone,
  Pin,
  Shield,
  Spark,
  User,
  Wallet,
  WhatsApp,
} from "@/components/Icons";
import { ArrowDoodle, BusScene, HillScene, ReceiptArt, Stamp } from "@/components/Art";
import { ContactForm } from "@/components/ContactForm";
import { AppMock, BrowserFrame } from "@/components/AppMock";
import {
  audiences,
  badges,
  cardFeatures,
  compliancePoints,
  faq,
  feePoints,
  freeHook,
  freeItems,
  appPoints,
  idCard,
  modules,
  nepali,
  recordPoints,
  site,
  techImages,
  techStack,
  trustSchools,
} from "@/lib/site";
import type { ReactNode } from "react";

const iconMap = {
  user: User,
  check: Check,
  wallet: Wallet,
  chart: Chart,
  people: People,
  chat: Chat,
  book: BookIcon,
  bus: Bus,
  bed: BedIcon,
  box: BoxIcon,
  shield: Shield,
} as const;

function SectionHead({
  index,
  label,
  title,
  body,
  ne,
}: {
  index: string;
  label: string;
  title: ReactNode;
  body?: string;
  ne?: string;
}) {
  return (
    <header className="sec-head">
      <p className="eyebrow">
        <span>{index}</span>
        {label}
      </p>
      <h2 className="sec-title">{title}</h2>
      {ne ? (
        <p className="sec-ne" lang="ne">
          {ne}
        </p>
      ) : null}
      {body ? <p className="sec-lede">{body}</p> : null}
    </header>
  );
}

/* ------------------------------------------------------------------ */
export function TrustStrip() {
  return (
    <section className="trust">
      <div className="wrap trust__inner">
        <span className="trust__label">Running in schools across Nepal</span>
        <ul className="trust__list">
          {trustSchools.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Product() {
  return (
    <section className="section" id="product">
      <div className="wrap">
        <div className="product__intro">
          <SectionHead
            index="01"
            label="Product"
            ne={nepali.product}
            title={
              <>
                The screen your office
                <br />
                opens every morning.
              </>
            }
            body="One dashboard for what came in, who is absent and who still owes. The same numbers your accountant and your principal read."
          />
          <a className="link-arrow" href="#contact">
            Walk through it with us <Arrow size={14} />
          </a>
        </div>

        <div className="product__shot">
          <BrowserFrame>
            <AppMock screen="students" />
          </BrowserFrame>
        </div>

        <ul className="product__facts">
          <li>
            <span>Setup</span>
            <strong>Live in 2 to 3 weeks</strong>
          </li>
          <li>
            <span>Hardware</span>
            <strong>Works with ZKTeco</strong>
          </li>
          <li>
            <span>Training</span>
            <strong>In Nepali, on site</strong>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Benefits() {
  return (
    <section className="section section--tight">
      <div className="wrap benefits">
        <article className="benefit">
          <HillScene className="benefit__art" />
          <div>
            <h3>Every rupee accounted for</h3>
            <p>Collection rate, outstanding balances and receipts, the moment they happen.</p>
          </div>
        </article>
        <article className="benefit">
          <BusScene className="benefit__art" />
          <div>
            <h3>Safe journeys home</h3>
            <p>Bus location and boarding alerts, straight to the guardian&rsquo;s phone.</p>
          </div>
        </article>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function FreePackage() {
  return (
    <section className="section section--sage" id="pricing">
      <div className="wrap">
        <SectionHead
          index="02"
          label="Pricing"
          ne={nepali.pricing}
          title={
            <>
              The whole package, free.
              <br />
              Every school, every year.
            </>
          }
          body="Software, hosting, apps, website, GPS and the attendance machine. Supplied, installed and supported at no cost."
        />

        <ul className="free-grid">
          {freeItems.map((f) => (
            <li className="free-card" key={f.title}>
              <span className="free-card__check">
                <Check size={12} />
              </span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </li>
          ))}
        </ul>

        <div className="free-hook">
          <p className="free-hook__q">
            <Spark size={15} />
            {freeHook.question}
          </p>
          <p className="free-hook__a">{freeHook.answer}</p>
          <p className="free-hook__ne" lang="ne">
            {freeHook.answerNe}
          </p>
          <a className="link-arrow" href="#contact">
            Start free, book a demo <Arrow size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Modules() {
  return (
    <section className="section" id="features">
      <div className="wrap">
        <SectionHead
          index="03"
          label="Features"
          ne={nepali.features}
          title="Everything the school does, in eleven modules."
          body="Switch on what you need this term and add the rest as you grow."
        />

        <div className="modules">
          {modules.map((m) => {
            const Icon = iconMap[m.icon];
            return (
              <article className="module" key={m.title}>
                <span className="module__icon">
                  <Icon size={18} />
                </span>
                <h3>{m.title}</h3>
                <p>{m.body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Fees() {
  return (
    <section className="section section--sage">
      <div className="wrap split">
        <div className="split__copy">
          <p className="eyebrow">
            <span>05</span>Fees
          </p>
          <h2 className="sec-title">Fee day, without the queue.</h2>
          <p className="sec-ne" lang="ne">
            {nepali.fees}
          </p>
          <p className="sec-lede">
            Publish the structure once. Vidhyalaya handles invoices, part-payments and reminders,
            and tells you the collection rate before the board asks.
          </p>
          <ul className="ticks">
            {feePoints.map((p) => (
              <li key={p}>
                <Check size={13} />
                {p}
              </li>
            ))}
          </ul>
          <a className="link-arrow" href="#contact">
            Ask about fee setup <Arrow size={14} />
          </a>
        </div>

        <div className="ledger">
          <div className="ledger__head">
            <span className="ledger__label">Collection rate</span>
            <span className="ledger__stamp">This term</span>
          </div>
          <div className="ledger__rate">
            <strong>75.6%</strong>
            <em>NPR 110,054 of NPR 145,520</em>
          </div>
          <div className="ledger__bar">
            <span style={{ width: "75.6%" }} />
          </div>
          <div className="ledger__grid">
            <div>
              <span>Total billed</span>
              <strong>NPR 145,520</strong>
            </div>
            <div>
              <span>Outstanding</span>
              <strong>NPR 35,440</strong>
            </div>
          </div>
          <div className="ledger__row">
            <span className="ledger__avatar">AS</span>
            <span>
              <strong>Aarav Sharma</strong>
              <em>Class 1 (A) · Computer Lab Fee</em>
            </span>
            <span className="ledger__amount">+ NPR 391</span>
          </div>
          <div className="ledger__row">
            <span className="ledger__avatar">KT</span>
            <span>
              <strong>Karuna Shrestha</strong>
              <em>Class 1 (B) · Tuition Fee</em>
            </span>
            <span className="ledger__amount">+ NPR 3,150</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Records() {
  return (
    <section className="section">
      <div className="wrap split split--rev">
        <div className="split__shot">
          <BrowserFrame>
            <AppMock screen="staff" className="ui--compact" />
          </BrowserFrame>
          <ReceiptArt className="split__doodle" />
        </div>

        <div className="split__copy">
          <p className="eyebrow">
            <span>06</span>Records
          </p>
          <h2 className="sec-title">Every child, one file.</h2>
          <p className="sec-ne" lang="ne">
            {nepali.records}
          </p>
          <p className="sec-lede">
            Marks, guardians, fees and bus route live on the same record, so nothing has to be
            copied twice.
          </p>
          <ul className="ticks">
            {recordPoints.map((p) => (
              <li key={p}>
                <Check size={13} />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function StudentCard() {
  return (
    <section className="section section--sage" id="id-cards">
      <div className="wrap split">
        <div className="split__copy">
          <p className="eyebrow">
            <span>04</span>Smart ID cards
          </p>
          <h2 className="sec-title">One card runs the whole day.</h2>
          <p className="sec-ne" lang="ne">
            {nepali.cards}
          </p>
          <p className="sec-lede">
            Printed from the same record: photo, class and a QR the gate reads at drop-off.
            Attendance, the library, the canteen and the gate, all on one tap.
          </p>
          <ul className="ticks">
            {cardFeatures.map((p) => (
              <li key={p}>
                <Check size={13} />
                {p}
              </li>
            ))}
          </ul>
          <a className="link-arrow" href="#pricing">
            Cards come with the free package <Arrow size={14} />
          </a>
        </div>

        <figure className="card-figure">
          <div className="card-figure__frame">
            <Image
              src={idCard.image}
              alt={idCard.alt}
              width={idCard.width}
              height={idCard.height}
              sizes="(max-width: 860px) 62vw, 300px"
            />
          </div>
          <figcaption className="card-figure__caption">
            Student ID · printed at the front desk
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function TechStack() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead
          index="07"
          label="Technology"
          ne={nepali.tech}
          title="Hardware you can hold, software it already talks to."
          body="Vidhyalaya is built around the devices schools in Nepal actually use, not the other way round."
        />

        <div className="tech-feature">
          <div className="tech-figures">
            {techImages.map((t) => (
              <figure className="tech-figure" key={t.image}>
                <Image
                  src={t.image}
                  alt={t.alt}
                  width={1024}
                  height={1024}
                  sizes="(max-width: 860px) 88vw, 420px"
                />
                <figcaption>{t.caption}</figcaption>
              </figure>
            ))}
          </div>

          <ul className="tech tech--stacked">
            {techStack.map((t) => (
              <li className="tech__item" key={t.title}>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function AppShowcase() {
  return (
    <section className="section section--sage">
      <div className="wrap split">
        <div className="split__copy">
          <p className="eyebrow">
            <span>08</span>Mobile app
          </p>
          <h2 className="sec-title">The school, in every guardian&rsquo;s pocket.</h2>
          <p className="sec-ne" lang="ne">
            {nepali.app}
          </p>
          <p className="sec-lede">
            Free for guardians, teachers and staff. Android and iOS, in Nepali and English.
          </p>
          <ul className="ticks">
            {appPoints.map((p) => (
              <li key={p}>
                <Check size={13} />
                {p}
              </li>
            ))}
          </ul>
          <a className="link-arrow" href="#contact">
            Try the app in the demo <Arrow size={14} />
          </a>
        </div>

        <div className="split__shot">
          <div className="phone">
            <div className="phone__notch" />
            <div className="phone__screen">
              <p className="phone__title">Notices</p>
              <div className="phone__note">
                <span className="phone__dot phone__dot--green" />
                <span>
                  <strong>Fee receipt · NPR 3,150</strong>
                  <em>Tuition fee, Term 2, paid via eSewa</em>
                </span>
              </div>
              <div className="phone__note">
                <span className="phone__dot phone__dot--amber" />
                <span>
                  <strong>Bus arrived at gate</strong>
                  <em>Route 4 · 3:42 PM · Aarav boarded</em>
                </span>
              </div>
              <div className="phone__note">
                <span className="phone__dot phone__dot--blue" />
                <span>
                  <strong>Results published</strong>
                  <em>Term 1 report card is ready to view</em>
                </span>
              </div>
              <div className="phone__note">
                <span className="phone__dot phone__dot--green" />
                <span>
                  <strong>Attendance · Present</strong>
                  <em>Marked at the gate, 9:58 AM</em>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Compliance() {
  return (
    <section className="section section--tight" id="compliance">
      <div className="wrap compliance">
        <div className="compliance__copy">
          <p className="eyebrow">
            <span>10</span>Trust
          </p>
          <h2 className="sec-title">Certified, registered, hosted here.</h2>
          <p className="sec-ne" lang="ne">
            {nepali.compliance}
          </p>
          <p className="sec-lede">Student data is the most sensitive record a school keeps.</p>
          <ul className="ticks ticks--tight">
            {compliancePoints.map((p) => (
              <li key={p}>
                <Shield size={13} />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="badges">
          {badges.map((b) => (
            <figure className="badge" key={b.key}>
              <div className="badge__img">
                <Image
                  src={b.image}
                  alt={`${b.title}, ${b.subtitle}`}
                  width={b.width}
                  height={b.height}
                  sizes="(max-width: 720px) 40vw, 200px"
                />
              </div>
              <figcaption>
                <strong>{b.title}</strong>
                <span>{b.subtitle}</span>
              </figcaption>
            </figure>
          ))}
          <div className="badges__stamp">
            <Stamp id="compliance" />
            <p>Kathmandu data centre<br />Nightly encrypted backups</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Audiences() {
  return (
    <section className="section section--sage">
      <div className="wrap">
        <SectionHead index="09" label="Who it's for" ne={nepali.audiences} title="Built for the school you actually run." />
        <div className="audiences">
          {audiences.map((a) => (
            <article className="audience" key={a.title}>
              <h3>{a.title}</h3>
              <p>{a.body}</p>
              <ul>
                {a.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Faq() {
  return (
    <section className="section" id="faq">
      <div className="wrap">
        <SectionHead
          index="11"
          label="FAQ"
          ne={nepali.faq}
          title="The questions principals ask first."
          body="If yours is not here, call us. A person answers, in Nepali or English."
        />
        <dl className="faq">
          {faq.map((item) => (
            <div className="faq__item" key={item.q}>
              <dt>{item.q}</dt>
              <dd>{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Contact() {
  const c = site.contact;
  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <div className="contact__head">
          <p className="eyebrow">
            <span>12</span>Contact
          </p>
          <h2 className="sec-title">Book a demo, or just call.</h2>
          <p className="sec-ne" lang="ne">
            {nepali.contact}
          </p>
          <p className="sec-lede">
            We&rsquo;ll look at your academic calendar and fee heads, not a slide deck.
          </p>
          <ArrowDoodle className="contact__doodle" />
        </div>

        <div className="contact__grid">
          <div className="contact__info">
            <div className="info-row">
              <span className="info-row__icon">
                <Phone size={15} />
              </span>
              <span>
                <em>Sales &amp; demos</em>
                <span className="info-row__numbers">
                  {c.salesPhones.map((p) => (
                    <a key={p.href} href={p.href}>
                      {p.display}
                    </a>
                  ))}
                </span>
              </span>
            </div>

            <a
              className="info-row"
              href={`https://wa.me/${c.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="info-row__icon">
                <WhatsApp size={15} />
              </span>
              <span>
                <em>WhatsApp</em>
                <strong>{c.salesPhones[0].display}</strong>
              </span>
            </a>

            <a className="info-row" href={`mailto:${c.email}`}>
              <span className="info-row__icon">
                <Mail size={15} />
              </span>
              <span>
                <em>Email</em>
                <strong>{c.email}</strong>
              </span>
            </a>

            <div className="info-row-group">
              <a
                className="info-row"
                href={c.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="info-row__icon">
                  <Pin size={15} />
                </span>
                <span>
                  <em>Office</em>
                  <strong>{c.addressLine2}</strong>
                  <i>{c.addressLine1}</i>
                </span>
              </a>
              <div className="info-row">
                <span className="info-row__icon" />
                <span>
                  <i>
                    <a href={c.officePhoneHref}>{c.officePhone}</a>
                  </i>
                </span>
              </div>
            </div>

            <p className="contact__hours">
              <Clock size={13} />
              {c.hours}
            </p>

            <p className="contact__promise">
              <Bell size={13} />
              A reply within one working day.
            </p>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
