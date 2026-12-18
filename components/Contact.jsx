import Image from "next/image";
import { useState } from "react";
import { profile } from "../data/profile";
import SocialLinks from "./SocialLinks";

const FORM_ENDPOINT = "https://getform.io/f/cebb5ba3-4e44-40ec-b268-216f06385b9e";
const EMPTY = { name: "", email: "", phone: "", subject: "", message: "" };

const FEEDBACK_STYLES = {
  success: "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400 dark:text-emerald-200",
  error: "border-rose-500 bg-rose-500/10 text-rose-700 dark:border-rose-400 dark:text-rose-200",
  info: "border-indigo-500 bg-indigo-500/10 text-indigo-700 dark:border-indigo-400 dark:text-indigo-200",
};

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [feedback, setFeedback] = useState({ type: "idle", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setFeedback({ type: "idle", message: "" });
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback({ type: "info", message: "Sending your message…" });

    // FormData picks up the hidden honeypot field too, which Getform uses to drop spam.
    const formData = new FormData(e.currentTarget);
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`Form submission failed: ${response.status}`);
      setFeedback({ type: "success", message: "Thanks for reaching out! I’ll get back to you shortly." });
      setValues(EMPTY);
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setFeedback({
        type: "error",
        message: `Something went wrong while sending your message. Please try again or email me at ${profile.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <p className="eyebrow">Contact</p>
      <h2 id="contact-title" className="py-4">
        Get in touch
      </h2>
      <div className="grid gap-8 lg:grid-cols-5">
        <div className="card flex flex-col p-6 lg:col-span-2">
          <div className="relative aspect-video w-full overflow-hidden rounded-xl">
            <Image
              className="object-cover transition duration-300 hover:scale-105"
              src="/assets/contact.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
          <h3 className="mt-6 text-2xl">{profile.name}</h3>
          <p className="font-medium text-brand dark:text-brand-2">{profile.role}</p>
          <p className="mt-4">
            I&apos;m interested in senior ServiceNow development and broader systems engineering opportunities involving integrations and automation. I&apos;m also available for selected freelance projects. Contact me here or email me
            directly at{" "}
            <a
              href={`mailto:${profile.email}`}
              className="font-semibold break-all text-gray-800 underline underline-offset-4 dark:text-gray-100"
            >
              {profile.email}
            </a>
            .
          </p>
          <p className="mt-8 text-sm tracking-widest uppercase">Connect with me</p>
          <SocialLinks className="mt-4 flex-wrap" />
        </div>

        <div className="card p-6 lg:col-span-3">
          <form onSubmit={onSubmit}>
            {/* Honeypot: hidden from people, filled in by bots. */}
            <input type="hidden" name="_gotcha" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex flex-col">
                <label htmlFor="contact-name" className="field-label">
                  Name
                </label>
                <input
                  id="contact-name"
                  className="field"
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={values.name}
                  required
                  onChange={onChange}
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="contact-phone" className="field-label">
                  Phone (optional)
                </label>
                <input
                  id="contact-phone"
                  className="field"
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  value={values.phone}
                  onChange={onChange}
                />
              </div>
            </div>
            <div className="mt-4 flex flex-col">
              <label htmlFor="contact-email" className="field-label">
                Email
              </label>
              <input
                id="contact-email"
                className="field"
                type="email"
                name="email"
                autoComplete="email"
                value={values.email}
                required
                onChange={onChange}
              />
            </div>
            <div className="mt-4 flex flex-col">
              <label htmlFor="contact-subject" className="field-label">
                Subject
              </label>
              <input
                id="contact-subject"
                className="field"
                type="text"
                name="subject"
                value={values.subject}
                onChange={onChange}
              />
            </div>
            <div className="mt-4 flex flex-col">
              <label htmlFor="contact-message" className="field-label">
                Message
              </label>
              <textarea
                id="contact-message"
                className="field"
                rows={8}
                name="message"
                value={values.message}
                required
                onChange={onChange}
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary mt-6 w-full py-4 disabled:cursor-not-allowed disabled:opacity-70"
              disabled={submitting}
            >
              {submitting ? "Sending…" : "Send message"}
            </button>
            <div role="status" aria-live="polite">
              {feedback.type !== "idle" && (
                <p className={`mt-4 rounded-xl border p-4 text-sm font-medium ${FEEDBACK_STYLES[feedback.type]}`}>
                  {feedback.message}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
