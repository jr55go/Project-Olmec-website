"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

const interests = [
  "Collaboration",
  "Scientific swarms",
  "Policy systems",
  "Digital twins",
  "Research",
  "Other",
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const body = String(data.get("message") ?? "").trim();
    if (!name || !email || !body) {
      setStatus("error");
      setMessage("Please complete the required fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          organization: data.get("organization"),
          email: data.get("email"),
          interest: data.get("interest"),
          message: data.get("message"),
          website: data.get("website"),
          startedAt: startedAt.current,
        }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(payload.error || "The inquiry could not be sent.");
      }
      form.reset();
      setStatus("sent");
      setMessage("The laboratory has received your inquiry.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "The inquiry could not be sent.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="block">
        <span className="label">Name</span>
        <input className="field" name="name" required maxLength={120} />
      </label>
      <label className="block">
        <span className="label">Organization</span>
        <input className="field" name="organization" maxLength={160} />
      </label>
      <label className="block">
        <span className="label">Email</span>
        <input className="field" type="email" name="email" required maxLength={160} />
      </label>
      <label className="block">
        <span className="label">Interest</span>
        <select className="field" name="interest" defaultValue="Collaboration">
          {interests.map((interest) => (
            <option key={interest}>{interest}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="label">Message</span>
        <textarea className="field min-h-36 resize-y" name="message" required maxLength={4000} />
      </label>
      <button type="submit" className="btn btn-dark" disabled={status === "sending"}>
        {status === "sending" ? "Sending" : "Send inquiry →"}
      </button>
      {message && (
        <p className={status === "error" ? "text-near-black" : "text-forest"} role="status">
          {message}
        </p>
      )}
    </form>
  );
}
