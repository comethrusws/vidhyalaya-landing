"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { Arrow } from "@/components/Icons";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          school: data.get("school") ?? "",
          name: data.get("name") ?? "",
          phone: data.get("phone") ?? "",
          email: data.get("email") ?? "",
          message: data.get("message") ?? "",
          company: data.get("company") ?? "",
        }),
      });

      const result = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !result.ok) {
        setError(result.error ?? "Something went wrong. Please try again or call us.");
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("sent");
    } catch {
      setError("No connection to our server. Please check your network or call us.");
      setStatus("error");
    }
  }

  const sending = status === "sending";

  return (
    <div className="form-card">
      <div className="form-card__head">
        <h3>Book a free demo</h3>
        <p>Five fields. One working day to reply.</p>
      </div>

      {status === "sent" ? (
        <div className="form__success" role="status">
          <strong>Request sent. We&rsquo;ll be in touch.</strong>
          <p>
            Our team has your details and will reply within one working day. Prefer to talk
            now? Call{" "}
            <a href={site.contact.salesPhones[0].href}>{site.contact.salesPhones[0].display}</a>{" "}
            or email <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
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
              maxLength={120}
              placeholder="Shree Janata Secondary School"
            />
          </div>

          <div className="field">
            <label htmlFor="name">Your name *</label>
            <input
              id="name"
              name="name"
              required
              maxLength={100}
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
              maxLength={40}
              autoComplete="tel"
              placeholder="98XXXXXXXX"
            />
          </div>

          <div className="field">
            <label htmlFor="email">Email (optional)</label>
            <input
              id="email"
              name="email"
              type="email"
              maxLength={160}
              autoComplete="email"
              placeholder="principal@school.edu.np"
            />
          </div>

          <div className="field">
            <label htmlFor="message">Anything we should know?</label>
            <textarea
              id="message"
              name="message"
              rows={3}
              maxLength={2000}
              placeholder="We run two campuses and need attendance, fees and EMIS reporting."
            />
          </div>

          {/* Honeypot: hidden from people, filled by bots. */}
          <div className="form__honeypot" aria-hidden="true">
            <label htmlFor="company">Company</label>
            <input id="company" name="company" tabIndex={-1} autoComplete="off" />
          </div>

          <button className="btn btn--ink btn--block" type="submit" disabled={sending}>
            {sending ? "Sending…" : "Send demo request"} {sending ? null : <Arrow size={15} />}
          </button>

          <p className="form__error" role="alert" aria-live="polite" hidden={!error}>
            {error}
          </p>

          <p className="form__foot">
            We email the team straight away and don&rsquo;t add you to marketing lists. Rather
            chat?{" "}
            <a
              href={`https://wa.me/${site.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp us
            </a>
            .
          </p>
        </form>
      )}
    </div>
  );
}
