"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";

const projectTypes = [
  "New Residential Build",
  "Structural Renovation / Remodel",
  "Commercial / Office Fit-Out",
  "Project Management & Supervision",
  "General Real Estate Inquiry",
];

export default function ConsultationForm() {
  const [fullName, setFullName] = useState("");
  const [phoneOrWhatsapp, setPhoneOrWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(projectTypes[0]);
  const [regionOrArea, setRegionOrArea] = useState("");
  const [estimatedBudget, setEstimatedBudget] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phoneOrWhatsapp,
          email,
          projectType,
          regionOrArea,
          estimatedBudget,
          message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMsg(data.error || "Unable to submit your request right now.");
        setSubmitting(false);
        return;
      }

      setSubmitting(false);
      setSubmitted(true);
      setFullName("");
      setPhoneOrWhatsapp("");
      setEmail("");
      setRegionOrArea("");
      setEstimatedBudget("");
      setMessage("");
    } catch {
      setSubmitting(false);
      setErrorMsg("Network error while sending your inquiry. Please try again.");
    }
  }

  if (submitted) {
    return (
      <div className="bg-white border border-sand p-8 sm:p-10 space-y-4">
        <div className="inline-flex items-center gap-2 text-brass-dark font-semibold text-sm">
          <CheckCircle2 className="w-5 h-5" />
          Inquiry Received
        </div>
        <h3 className="font-display text-2xl font-bold text-obsidian">
          Your Project Brief Has Been Sent
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          Thank you for reaching out to Tiwani Concepts. We review incoming
          consultations promptly and respond within 24 hours to coordinate a
          site visit or virtual call.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="inline-flex items-center gap-2 bg-obsidian text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 hover:bg-charcoal transition-colors"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-sand p-7 sm:p-10 space-y-6"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-brass-dark">
          Project Brief
        </p>
        <h2 className="font-display text-2xl font-bold text-obsidian mt-1">
          Request a Consultation or Site Assessment
        </h2>
      </div>

      {errorMsg && (
        <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-800 p-4 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-wider text-obsidian mb-2"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full border border-sand bg-stone/50 px-4 py-3 text-sm text-obsidian focus:outline-none focus:border-obsidian"
          />
        </div>

        <div>
          <label
            htmlFor="phoneOrWhatsapp"
            className="block text-xs font-semibold uppercase tracking-wider text-obsidian mb-2"
          >
            Phone or WhatsApp *
          </label>
          <input
            id="phoneOrWhatsapp"
            type="text"
            required
            value={phoneOrWhatsapp}
            onChange={(e) => setPhoneOrWhatsapp(e.target.value)}
            placeholder="+234 ... or international number"
            className="w-full border border-sand bg-stone/50 px-4 py-3 text-sm text-obsidian focus:outline-none focus:border-obsidian"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-obsidian mb-2"
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full border border-sand bg-stone/50 px-4 py-3 text-sm text-obsidian focus:outline-none focus:border-obsidian"
          />
        </div>

        <div>
          <label
            htmlFor="projectType"
            className="block text-xs font-semibold uppercase tracking-wider text-obsidian mb-2"
          >
            Project Type *
          </label>
          <select
            id="projectType"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="w-full border border-sand bg-stone/50 px-4 py-3 text-sm text-obsidian focus:outline-none focus:border-obsidian"
          >
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="regionOrArea"
            className="block text-xs font-semibold uppercase tracking-wider text-obsidian mb-2"
          >
            Project City / Corridor / Country
          </label>
          <input
            id="regionOrArea"
            type="text"
            value={regionOrArea}
            onChange={(e) => setRegionOrArea(e.target.value)}
            placeholder="e.g., Lagos, Nigeria or Diaspora inquiry"
            className="w-full border border-sand bg-stone/50 px-4 py-3 text-sm text-obsidian focus:outline-none focus:border-obsidian"
          />
        </div>

        <div>
          <label
            htmlFor="estimatedBudget"
            className="block text-xs font-semibold uppercase tracking-wider text-obsidian mb-2"
          >
            Estimated Budget Range (Optional)
          </label>
          <input
            id="estimatedBudget"
            type="text"
            value={estimatedBudget}
            onChange={(e) => setEstimatedBudget(e.target.value)}
            placeholder="e.g., Flexible / Discuss on call"
            className="w-full border border-sand bg-stone/50 px-4 py-3 text-sm text-obsidian focus:outline-none focus:border-obsidian"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-semibold uppercase tracking-wider text-obsidian mb-2"
        >
          Project Scope & Goals *
        </label>
        <textarea
          id="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your build, renovation, timeline, drawings, or questions..."
          className="w-full border border-sand bg-stone/50 px-4 py-3 text-sm text-obsidian focus:outline-none focus:border-obsidian"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-obsidian hover:bg-charcoal text-white font-semibold text-xs uppercase tracking-wider px-8 py-4 transition-colors disabled:opacity-60"
      >
        {submitting ? "Sending Inquiry..." : "Submit Consultation Request"}
        <ArrowUpRight className="w-4 h-4 text-brass" />
      </button>
    </form>
  );
}