"use client";

import { FormEvent, useState } from "react";
import { CheckIcon, CopyIcon, MailIcon } from "./Icons";
import { PROFILE } from "@/lib/data";

type Fields = "name" | "email" | "subject" | "message";
type Errors = Partial<Record<Fields, string>>;

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function validate(v: Record<Fields, string>): Errors {
  const e: Errors = {};
  if (v.name.length < 2) e.name = "Please enter your name (at least 2 characters).";
  if (!EMAIL_RE.test(v.email)) e.email = "Please enter a valid email address.";
  if (v.subject.length < 3) e.subject = "Please add a subject (at least 3 characters).";
  if (v.message.length < 10) e.message = "Your message should be at least 10 characters.";
  return e;
}

export function EmailCard() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="contact-email-box">
      <a className="mail-link" href={`mailto:${PROFILE.email}`}>
        <MailIcon width={18} height={18} />
        <span>{PROFILE.email}</span>
      </a>
      <button type="button" className="copy-btn" onClick={copyEmail} aria-label="Copy email address">
        {copied ? <CheckIcon width={15} height={15} /> : <CopyIcon width={15} height={15} />}
        <span>{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState<{ kind: "ok" | "bad"; text: string } | null>(null);

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "");
    const values = {
      name: get("name").trim(),
      email: get("email").trim(),
      subject: get("subject").trim(),
      message: get("message").trim(),
    };

    setNotice(null);
    const local = validate(values);
    setErrors(local);
    const first = Object.keys(local)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: get("website") }),
      });
      const body = (await res.json()) as {
        ok?: boolean;
        message?: string;
        errors?: Errors;
      };
      if (body.ok) {
        form.reset();
        setErrors({});
        setNotice({ kind: "ok", text: body.message || "Thanks! Your message has been sent." });
      } else {
        if (body.errors) setErrors(body.errors);
        setNotice({ kind: "bad", text: body.message || "Please check the highlighted fields." });
      }
    } catch {
      setNotice({
        kind: "bad",
        text: "Network error. Please try again, or email me directly.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="contact-form reveal" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <div className={"field" + (errors.name ? " invalid" : "")}>
          <label htmlFor="f-name">Name</label>
          <input
            id="f-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            maxLength={80}
            required
          />
          {errors.name && <small className="err">{errors.name}</small>}
        </div>

        <div className={"field" + (errors.email ? " invalid" : "")}>
          <label htmlFor="f-email">Email</label>
          <input
            id="f-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            maxLength={120}
            required
          />
          {errors.email && <small className="err">{errors.email}</small>}
        </div>
      </div>

      <div className={"field" + (errors.subject ? " invalid" : "")}>
        <label htmlFor="f-subject">Subject</label>
        <input
          id="f-subject"
          name="subject"
          type="text"
          placeholder="Software Developer opportunity"
          maxLength={120}
          required
        />
        {errors.subject && <small className="err">{errors.subject}</small>}
      </div>

      <div className={"field" + (errors.message ? " invalid" : "")}>
        <label htmlFor="f-message">Message</label>
        <textarea
          id="f-message"
          name="message"
          rows={5}
          placeholder="Share a brief note about the role, team, or project."
          maxLength={3000}
          required
        />
        {errors.message && <small className="err">{errors.message}</small>}
      </div>

      <input
        className="hp"
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <button className="btn btn-primary" type="submit" disabled={sending}>
        {sending ? "Sending message…" : "Send message"}
      </button>

      <p
        className={"notice" + (notice ? " " + notice.kind : "")}
        role="status"
        aria-live="polite"
      >
        {notice?.kind === "ok" && <CheckIcon width={16} height={16} />}
        {notice?.text}
      </p>
    </form>
  );
}
