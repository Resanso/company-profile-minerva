"use client";

import { useState } from "react";
import { ActionButton } from "@/components/ui/action";
import type { Content } from "@/data/content";
import { currentLanguage, track } from "@/lib/analytics";

const FIELD =
  "w-full border border-line bg-surface px-4 py-3 text-base md:text-[0.9375rem] text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none";

const LABEL = "mb-2 block text-sm font-medium text-ink-strong";

/** Contact details and the briefing request form, posting to /api/contact. */
export function ContactForm({ t }: { t: Content["ui"]["contact"] }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">(
    "idle",
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus("success");
        track("generate_lead", { form: "contact", language: currentLanguage() });
        setFormData({ name: "", email: "", company: "", phone: "", message: "" });
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-x-16 gap-y-14 lg:grid-cols-2">
      {/* Details */}
      <div>
        <dl className="border-t border-line">
          <div className="grid grid-cols-1 gap-1 border-b border-line py-6 sm:grid-cols-[8rem_1fr]">
            <dt className="type-eyebrow text-ink-subtle">{t.email}</dt>
            <dd>
              <a
                href="mailto:minervaenergyid@gmail.com"
                className="-my-2 inline-block py-2 text-ink transition-colors hover:text-accent"
              >
                minervaenergyid@gmail.com
              </a>
            </dd>
          </div>

          <div className="grid grid-cols-1 gap-1 border-b border-line py-6 sm:grid-cols-[8rem_1fr]">
            <dt className="type-eyebrow text-ink-subtle">{t.phone}</dt>
            <dd>
              <a
                href="tel:+6282312872177"
                className="-my-2 inline-block py-2 text-ink transition-colors hover:text-accent"
              >
                +62 823-1287-2177
              </a>
            </dd>
          </div>

          <div className="grid grid-cols-1 gap-1 border-b border-line py-6 sm:grid-cols-[8rem_1fr]">
            <dt className="type-eyebrow text-ink-subtle">{t.office}</dt>
            <dd className="text-ink-muted">
              Garuda Spark Innovation Hub (GSIH)
              <br />
              Biomedical Campus, BSD City
              <br />
              Sampora, Cisauk, Tangerang
              <br />
              Banten, Indonesia
            </dd>
          </div>
        </dl>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={LABEL}>
              {t.name}
            </label>
            <input
              id="name"
              className={FIELD}
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>
          <div>
            <label htmlFor="company" className={LABEL}>
              {t.company}
            </label>
            <input
              id="company"
              className={FIELD}
              value={formData.company}
              onChange={(e) =>
                setFormData({ ...formData, company: e.target.value })
              }
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className={LABEL}>
              {t.email}
            </label>
            <input
              id="email"
              type="email"
              className={FIELD}
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
          <div>
            <label htmlFor="phone" className={LABEL}>
              {t.phone}
            </label>
            <input
              id="phone"
              className={FIELD}
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className={LABEL}>
            {t.message}
          </label>
          <textarea
            id="message"
            rows={5}
            className={FIELD}
            required
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
          />
        </div>

        {submitStatus === "success" && (
          <p className="border-l-2 border-accent bg-accent-soft px-4 py-3 text-sm text-ink">
            {t.success}
          </p>
        )}
        {submitStatus === "error" && (
          <p className="border-l-2 border-destructive bg-destructive/5 px-4 py-3 text-sm text-ink">
            {t.error}
          </p>
        )}

        <ActionButton
          type="submit"
          variant="accent"
          disabled={isSubmitting}
        >
          {isSubmitting ? t.sending : t.send}
        </ActionButton>
      </form>
    </div>
  );
}
