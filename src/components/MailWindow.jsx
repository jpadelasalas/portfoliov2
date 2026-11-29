"use client";

import { useState } from "react";
import { profile, socialLinks } from "@/data/PortfolioData";

const DEFAULT_SUBJECT = "Hello from your portfolio";
const USE_EMAILJS = process.env.NEXT_PUBLIC_USE_EMAILJS === "true";

export function buildMailto(to, { name, subject, message }) {
  const body = [message.trim(), name.trim() && `— ${name.trim()}`].filter(Boolean).join("\n\n");
  const q = `subject=${encodeURIComponent(subject.trim() || DEFAULT_SUBJECT)}`;
  return `mailto:${to}?${q}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
}

// EmailJS REST API via fetch: same service as before, no SDK dependency.
async function sendWithEmailJS({ name, subject, message }) {
  const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
      template_id: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
      user_id: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
      template_params: { name, subject: subject.trim() || DEFAULT_SUBJECT, message },
    }),
  });
  if (!res.ok) throw new Error(await res.text());
}

export default function MailWindow() {
  const [form, setForm] = useState({ name: "", subject: "", message: "" });
  const [status, setStatus] = useState("");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!USE_EMAILJS) {
      window.location.href = buildMailto(profile.email, form);
      setStatus("Opening your mail app…");
      return;
    }
    setStatus("Sending…");
    try {
      await sendWithEmailJS(form);
      setForm({ name: "", subject: "", message: "" });
      setStatus("Message sent. Thanks!");
    } catch {
      setStatus(`Send failed. Email me directly: ${profile.email}`);
    }
  };

  const fields = [
    { k: "name", label: "Name", autoComplete: "name" },
    { k: "subject", label: "Subject", placeholder: DEFAULT_SUBJECT },
  ];

  return (
    <form onSubmit={submit} className="space-y-4 p-6 sm:p-8">
      <p className="grid grid-cols-[5.5rem_1fr] items-center font-mono text-sm">
        <span>To:</span>
        <a href={`mailto:${profile.email}`} className="sunken relative bg-[#F4F4F4] px-2 py-1 break-all text-[#0A246A] underline before:absolute before:inset-x-0 before:-inset-y-2.5">
          {profile.email}
        </a>
      </p>
      {fields.map((f) => (
        <label key={f.k} className="grid grid-cols-[5.5rem_1fr] items-center font-mono text-sm">
          <span>{f.label}:</span>
          <input className="field" value={form[f.k]} onChange={set(f.k)} autoComplete={f.autoComplete} placeholder={f.placeholder} />
        </label>
      ))}
      <label className="block font-mono text-sm">
        <span>Message:</span>
        <textarea className="field mt-1 min-h-36 resize-y" value={form.message} onChange={set("message")} />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="submit" className="btn">
          Send ▸
        </button>
        <p className="flex gap-4 text-base sm:text-[15px]">
          {socialLinks.map((s) => (
            <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer me" className="relative text-[#0A246A] underline before:absolute before:inset-x-0 before:-inset-y-2.5">
              {s.name}
            </a>
          ))}
        </p>
      </div>
      <p role="status" className="min-h-6 font-mono text-sm">
        {status}
      </p>
    </form>
  );
}
