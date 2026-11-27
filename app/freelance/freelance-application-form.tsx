"use client";

import type { FormEvent } from "react";
import { useState } from "react";

const projectTypes = [
  "New website",
  "Landing page",
  "Portfolio",
  "SaaS or dashboard",
  "Website redesign",
  "Performance cleanup",
];

const budgets = [
  "Under $500",
  "$500 - $1,000",
  "$1,000 - $2,500",
  "$2,500+",
  "Not sure yet",
];

const timelines = [
  "ASAP",
  "2 - 4 weeks",
  "1 - 2 months",
  "Flexible",
];

function fieldClass() {
  return "w-full bg-surface-low border border-outline-variant/20 px-4 py-3 text-sm text-on-surface placeholder:text-zinc-600 outline-none transition-colors focus:border-primary";
}

export function FreelanceApplicationForm({ emailLink }: { emailLink: string }) {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name") ? String(formData.get("name")) : "";
    const email = formData.get("email") ? String(formData.get("email")) : "";
    const company = formData.get("company") ? String(formData.get("company")) : "";
    const projectType = formData.get("projectType") ? String(formData.get("projectType")) : "";
    const budget = formData.get("budget") ? String(formData.get("budget")) : "";
    const timeline = formData.get("timeline") ? String(formData.get("timeline")) : "";
    const message = formData.get("message") ? String(formData.get("message")) : "";

    const subject = `Freelance website application from ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company / project: ${company || "N/A"}`,
      `Project type: ${projectType}`,
      `Budget: ${budget}`,
      `Timeline: ${timeline}`,
      "",
      "Project brief:",
      message,
    ].join("\n");

    setStatus("Opening your email client with the application details.");
    window.location.href = `${emailLink}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Freelance website project application"
      className="bg-surface-container p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="sm:col-span-1">
          <label
            htmlFor="name"
            className="block font-mono-tight text-[10px] text-zinc-500 mb-2"
          >
            Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={fieldClass()}
          />
        </div>

        <div className="sm:col-span-1">
          <label
            htmlFor="email"
            className="block font-mono-tight text-[10px] text-zinc-500 mb-2"
          >
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={fieldClass()}
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="company"
            className="block font-mono-tight text-[10px] text-zinc-500 mb-2"
          >
            Company / project
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            className={fieldClass()}
          />
        </div>

        <div>
          <label
            htmlFor="projectType"
            className="block font-mono-tight text-[10px] text-zinc-500 mb-2"
          >
            Project type *
          </label>
          <select
            id="projectType"
            name="projectType"
            required
            className={fieldClass()}
            defaultValue=""
          >
            <option value="" disabled>
              Select one
            </option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="budget"
            className="block font-mono-tight text-[10px] text-zinc-500 mb-2"
          >
            Budget *
          </label>
          <select
            id="budget"
            name="budget"
            required
            className={fieldClass()}
            defaultValue=""
          >
            <option value="" disabled>
              Select range
            </option>
            {budgets.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="timeline"
            className="block font-mono-tight text-[10px] text-zinc-500 mb-2"
          >
            Timeline *
          </label>
          <select
            id="timeline"
            name="timeline"
            required
            className={fieldClass()}
            defaultValue=""
          >
            <option value="" disabled>
              Select timeline
            </option>
            {timelines.map((timeline) => (
              <option key={timeline} value={timeline}>
                {timeline}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="block font-mono-tight text-[10px] text-zinc-500 mb-2"
          >
            Project brief *
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={7}
            placeholder="Tell me what you need built, who it is for, and any links or references I should see."
            className={fieldClass()}
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
        <p className="font-mono-tight text-[10px] text-zinc-500">
          Response window: 24-48 hours
        </p>
        <button
          type="submit"
          className="bg-primary text-primary-foreground px-8 py-4 font-headline font-bold text-sm tracking-widest uppercase hover:bg-acid-dim transition-all"
        >
          Apply now
        </button>
      </div>

      <p role="status" aria-live="polite" className="mt-4 text-sm text-primary">
        {status}
      </p>
    </form>
  );
}
