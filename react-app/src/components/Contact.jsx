import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Github, Linkedin, Mail, Send } from "lucide-react";
import { isSafeUrl } from "../utils/url.js";
import { SectionHeader } from "./SectionHeader.jsx";

export function Contact({ contact }) {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!name || !email || !message) {
      setStatus({ type: "error", text: "Please fill out your name, email, and message." });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: "success",
      text: `Opening your email client addressed to ${contact.email}.`
    });
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="06 / CONTACT"
          title="Let's secure and engineer your next system."
          subtitle="Available for Network Engineering, SOC Analyst roles, and infrastructure security consulting."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-editorial flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  Direct Email
                </p>
                <p className="mt-1 font-mono text-sm sm:text-base font-medium text-[#0B1220] truncate">
                  {contact.email}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 bg-slate-50 text-xs font-semibold text-[#0B1220] hover:border-cyan-500 hover:text-cyan-700 transition-colors shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-cyan-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {isSafeUrl(contact.linkedin) ? (
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-cyan-500 transition-colors flex items-center gap-3 group"
                >
                  <span className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-700 flex items-center justify-center group-hover:bg-cyan-600 group-hover:text-white transition-colors">
                    <Linkedin className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-sm text-[#0B1220]">LinkedIn</p>
                    <p className="font-mono text-xs text-slate-500">Connect ↗</p>
                  </div>
                </a>
              ) : null}

              {isSafeUrl(contact.github) ? (
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-cyan-500 transition-colors flex items-center gap-3 group"
                >
                  <span className="w-10 h-10 rounded-xl bg-slate-100 text-[#0B1220] flex items-center justify-center group-hover:bg-[#0B1220] group-hover:text-white transition-colors">
                    <Github className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-sm text-[#0B1220]">GitHub</p>
                    <p className="font-mono text-xs text-slate-500">Repositories ↗</p>
                  </div>
                </a>
              ) : null}
            </div>

            <div className="p-5 rounded-2xl bg-[#0B1220] text-white flex items-center gap-3.5">
              <Mail className="w-5 h-5 text-cyan-400 shrink-0" aria-hidden="true" />
              <p className="text-xs sm:text-sm text-slate-300">{contact.locationLabel}</p>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 p-7 sm:p-9 rounded-3xl bg-white border border-slate-200 shadow-editorial space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-600 mb-2"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Jane Doe"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-[#0B1220] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-600 mb-2"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="jane@company.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-[#0B1220] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 transition"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-600 mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={formState.message}
                onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Share your role, network security scope, or project details..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-[#0B1220] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 transition resize-y"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0B1220] text-white text-sm font-semibold hover:bg-cyan-600 transition-colors"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send via Email Client</span>
              </button>

              {status.text ? (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-xs font-medium ${
                    status.type === "error" ? "text-red-600" : "text-cyan-700"
                  }`}
                >
                  {status.text}
                </p>
              ) : null}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
