import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import { profile } from "../data/profile";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || "";

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({
    type: "idle", // idle | submitting | success | fallback | error
    message: "",
  });

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }
    if (!formData.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = "Subject is required.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      formData.subject.trim() || "Opportunity / Inquiry"
    );
    const body = encodeURIComponent(
      `Hi Arunkumar,\n\nName: ${formData.fullName.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    return `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    // If no backend or email service endpoint is configured, use an honest mailto fallback.
    if (!contactEndpoint) {
      const mailtoLink = buildMailtoHref();
      window.location.href = mailtoLink;
      setStatus({
        type: "fallback",
        message: `Email delivery endpoint is not configured. Your email app was opened to send directly to ${profile.contact.email}.`,
      });
      return;
    }

    setStatus({ type: "submitting", message: "" });

    try {
      const response = await fetch(contactEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.fullName.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      setStatus({
        type: "success",
        message: "Thank you! Your message has been sent successfully.",
      });
      setFormData({ fullName: "", email: "", subject: "", message: "" });
    } catch {
      setStatus({
        type: "error",
        message:
          "Unable to deliver via the contact service right now. You can use the direct email button below.",
      });
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title={profile.contact.heading}
          subtitle={profile.contact.supportingText}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div>
              <h3 className="text-lg font-bold text-white">
                Contact Information
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                Reach out directly via email, phone, or developer profiles.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={`mailto:${profile.contact.email}`}
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-900/75 border border-slate-800 hover:border-blue-500/40 transition-colors group"
              >
                <div className="p-2.5 rounded-lg bg-blue-500/15 text-blue-400">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono text-slate-500">Email</div>
                  <div className="text-sm font-medium text-slate-200 group-hover:text-cyan-300 truncate">
                    {profile.contact.email}
                  </div>
                </div>
              </a>

              <a
                href={`tel:${profile.contact.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-900/75 border border-slate-800 hover:border-blue-500/40 transition-colors group"
              >
                <div className="p-2.5 rounded-lg bg-cyan-500/15 text-cyan-400">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-500">Phone</div>
                  <div className="text-sm font-medium text-slate-200 group-hover:text-cyan-300">
                    {profile.contact.phone}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-900/75 border border-slate-800">
                <div className="p-2.5 rounded-lg bg-purple-500/15 text-purple-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-500">
                    Location
                  </div>
                  <div className="text-sm font-medium text-slate-200">
                    {profile.contact.location}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
                Developer Profiles
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={profile.social.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium bg-slate-900 text-slate-200 border border-slate-800 hover:border-blue-500/40 hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4 text-cyan-400" />
                  <span>GitHub: {profile.social.githubUsername}</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>

                {profile.social.linkedinUrl ? (
                  <a
                    href={profile.social.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium bg-slate-900 text-slate-200 border border-slate-800 hover:border-blue-500/40 hover:text-white transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-blue-400" />
                    <span>LinkedIn: {profile.social.linkedinUsername}</span>
                    <ExternalLink className="w-3 h-3 text-slate-500" />
                  </a>
                ) : (
                  <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium bg-slate-900 text-slate-300 border border-slate-800">
                    <Linkedin className="w-4 h-4 text-blue-400" />
                    <span>LinkedIn: {profile.social.linkedinUsername}</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
                >
                  Full Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className={`w-full px-4 py-3 rounded-xl bg-[#070B19] border text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 transition-colors ${
                    errors.fullName
                      ? "border-red-500/70 focus:ring-red-500/30"
                      : "border-slate-800 focus:border-blue-500 focus:ring-blue-500/25"
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
                >
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className={`w-full px-4 py-3 rounded-xl bg-[#070B19] border text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 transition-colors ${
                    errors.email
                      ? "border-red-500/70 focus:ring-red-500/30"
                      : "border-slate-800 focus:border-blue-500 focus:ring-blue-500/25"
                  }`}
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
              >
                Subject *
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Software Developer Opportunity / Project Inquiry"
                className={`w-full px-4 py-3 rounded-xl bg-[#070B19] border text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 transition-colors ${
                  errors.subject
                    ? "border-red-500/70 focus:ring-red-500/30"
                    : "border-slate-800 focus:border-blue-500 focus:ring-blue-500/25"
                }`}
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-red-400">{errors.subject}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
              >
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className={`w-full px-4 py-3 rounded-xl bg-[#070B19] border text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 transition-colors resize-y ${
                  errors.message
                    ? "border-red-500/70 focus:ring-red-500/30"
                    : "border-slate-800 focus:border-blue-500 focus:ring-blue-500/25"
                }`}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
              )}
            </div>

            {/* Status Feedback */}
            {status.type === "success" && (
              <div className="flex items-start gap-2.5 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-sm text-emerald-300">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{status.message}</span>
              </div>
            )}

            {(status.type === "fallback" || status.type === "error") && (
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-sm text-amber-200 space-y-3">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>{status.message}</span>
                </div>
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold bg-amber-500/20 hover:bg-amber-500/30 text-amber-100 border border-amber-400/30 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Compose Email in Mail App</span>
                </a>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={status.type === "submitting"}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 hover:opacity-95 shadow-lg shadow-blue-600/25 disabled:opacity-60 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>
                  {status.type === "submitting" ? "Sending..." : "Send Message"}
                </span>
              </button>

              <span className="text-xs text-slate-500">
                {contactEndpoint
                  ? "Connected to configured contact service"
                  : "Uses your default email client when API endpoint is unset"}
              </span>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

