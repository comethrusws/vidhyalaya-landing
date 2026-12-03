"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { Arrow } from "@/components/Icons";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      "Namaste Vidhyalaya team,",
      "",
      "I'd like to book a demo.",
      "",
      `School: ${data.get("school") ?? ""}`,
      `Name: ${data.get("name") ?? ""}`,
      `Phone: ${data.get("phone") ?? ""}`,
      data.get("message") ? `\nNotes: ${data.get("message")}` : "",
    ].join("\n");

    window.open(
      `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSent(true);
  }

  return (
    <div className="form-card">
      <div className="form-card__head">
        <h3>Book a free demo</h3>
        <p>Five fields. One working day to reply.</p>
      </div>

      {sent ? (
        <div className="form__success" role="status">
          <strong>Your details are ready in WhatsApp.</strong>
          <p>
            Press send there and we&rsquo;ll reply within one working day. Or email{" "}
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
          </p>
        </div>
      ) : (
        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="school">School / college *</label>
            <input
              id="school"
              name="school"
              required
              placeholder="Shree Janata Secondary School"
            />
          </div>

          <div className="field">
            <label htmlFor="name">Your name *</label>
            <input
              id="name"
              name="name"
              required
              placeholder="Ramesh Adhikari"
              autoComplete="name"
            />
          </div>

          <div className="field">
            <label htmlFor="phone">Phone / WhatsApp *</label>
            <input
              id="phone"
              name="phone"
              required
              inputMode="tel"
              autoComplete="tel"
              placeholder="98XXXXXXXX"
            />
          </div>

          <div className="field">
            <label htmlFor="message">Anything we should know?</label>
            <textarea
              id="message"
              name="message"
              rows={3}
              placeholder="We run two campuses and need attendance, fees and EMIS reporting."
            />
          </div>

          <button className="btn btn--ink btn--block" type="submit">
            Send demo request <Arrow size={15} />
          </button>

          <p className="form__foot">
            Opens WhatsApp with your details filled in. We don&rsquo;t add you to marketing lists.
          </p>
        </form>
      )}
    </div>
  );
}
