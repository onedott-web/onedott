"use client";

import { useState } from "react";
import { Button } from "@/components/common";

const INITIAL_VALUES = {
  name: "",
  email: "",
  company: "",
  projectType: "",
  budget: "",
  targetDate: "",
  website: "",
  message: "",
};

const INPUT_CLASS =
  "w-full min-h-12 rounded-[var(--radius-sm)] border border-border bg-surface-raised px-4 py-3 text-base text-text placeholder:text-text-muted/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

export function ContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | pending | success | error
  const [serverError, setServerError] = useState("");

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!values.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!values.message.trim()) {
      nextErrors.message = "Please tell us a little about your project.";
    }
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("pending");
    setServerError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data?.ok) {
        setStatus("error");
        setServerError(data?.error || "");
        return;
      }

      setStatus("success");
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch {
      setStatus("error");
      setServerError("");
    }
  };

  return (
    <form
      aria-label="Project enquiry"
      noValidate
      onSubmit={handleSubmit}
      className="space-y-6 rounded-[var(--radius-lg)] border border-border bg-surface p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-name" className="text-sm font-medium text-text">
            Name <span className="text-[var(--brand-orange)]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={handleChange("name")}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={INPUT_CLASS}
            placeholder="Your name"
          />
          {errors.name ? (
            <p
              id="contact-name-error"
              role="alert"
              className="text-sm text-[var(--brand-light-orange)]"
            >
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="contact-email" className="text-sm font-medium text-text">
            Email <span className="text-[var(--brand-orange)]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={handleChange("email")}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={INPUT_CLASS}
            placeholder="you@company.com"
          />
          {errors.email ? (
            <p
              id="contact-email-error"
              role="alert"
              className="text-sm text-[var(--brand-light-orange)]"
            >
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-company" className="text-sm font-medium text-text">
            Company
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={handleChange("company")}
            className={INPUT_CLASS}
            placeholder="Company or organisation"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="contact-type" className="text-sm font-medium text-text">
            Project type
          </label>
          <select
            id="contact-type"
            name="projectType"
            value={values.projectType}
            onChange={handleChange("projectType")}
            className={INPUT_CLASS}
          >
            <option value="">Select a project type</option>
            <option value="website">Website design and development</option>
            <option value="ecommerce">E-commerce store</option>
            <option value="web-app">Custom web application</option>
            <option value="not-sure">Not sure yet</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-budget" className="text-sm font-medium text-text">
            Budget range
          </label>
          <select
            id="contact-budget"
            name="budget"
            value={values.budget}
            onChange={handleChange("budget")}
            className={INPUT_CLASS}
          >
            <option value="">Select a budget range</option>
            <option value="under-5k">Under $5,000</option>
            <option value="5k-15k">$5,000 – $15,000</option>
            <option value="15k-plus">$15,000+</option>
            <option value="not-sure">Not sure yet</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="contact-date" className="text-sm font-medium text-text">
            Target launch date
          </label>
          <input
            id="contact-date"
            name="targetDate"
            type="text"
            value={values.targetDate}
            onChange={handleChange("targetDate")}
            className={INPUT_CLASS}
            placeholder="e.g. Q2 or flexible"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-website" className="text-sm font-medium text-text">
          Current website
        </label>
        <input
          id="contact-website"
          name="website"
          type="url"
          value={values.website}
          onChange={handleChange("website")}
          className={INPUT_CLASS}
          placeholder="https://example.com"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className="text-sm font-medium text-text">
          Tell us about your project{" "}
          <span className="text-[var(--brand-orange)]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={handleChange("message")}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${INPUT_CLASS} min-h-36 resize-y`}
          placeholder="Share what you want to build, who it's for, and any key goals."
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            role="alert"
            className="text-sm text-[var(--brand-light-orange)]"
          >
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button
          type="submit"
          variant="primary"
          loading={status === "pending"}
        >
          {status === "pending" ? "Sending…" : "Send project enquiry"}
        </Button>

        {status === "success" ? (
          <p
            aria-live="polite"
            className="text-sm text-[var(--brand-light-blue)]"
          >
            Thanks for reaching out. Your enquiry has been sent.
          </p>
        ) : null}

        {status === "error" ? (
          <p
            role="alert"
            className="text-sm text-[var(--brand-light-orange)]"
          >
            We couldn’t send your enquiry. Your details are still here. Please
            try again.
            {serverError ? ` (${serverError})` : ""}
          </p>
        ) : null}
      </div>
    </form>
  );
}
