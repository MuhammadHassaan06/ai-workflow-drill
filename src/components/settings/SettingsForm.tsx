"use client";

import React, { useState, useRef } from "react";
import { SettingsFormData, SettingsFormErrors } from "@/types/settings";
import { validateSettings } from "@/utils/validation";

export function SettingsForm() {
  const [formData, setFormData] = useState<SettingsFormData>({
    fullName: "",
    email: "",
    theme: "system",
  });

  const [errors, setErrors] = useState<SettingsFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const themeRef = useRef<HTMLSelectElement>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSubmitSuccess(false);

    // Clear error for field if user edits
    if (errors[name as keyof SettingsFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitSuccess(false);

    const validationErrors = validateSettings(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);

      // Focus first field with an error
      if (validationErrors.fullName) {
        fullNameRef.current?.focus();
      } else if (validationErrors.email) {
        emailRef.current?.focus();
      } else if (validationErrors.theme) {
        themeRef.current?.focus();
      }
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 400);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Live Region for Feedback */}
      <div role="status" aria-live="polite">
        {submitSuccess && (
          <div className="flex items-start gap-2.5 p-4 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-sm font-medium">
            <svg
              className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>Settings updated successfully!</span>
          </div>
        )}
      </div>

      {/* Full Name Field */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="fullName"
          className="text-sm font-medium text-zinc-900 dark:text-zinc-100 flex items-center gap-1 select-none"
        >
          Full Name
          <span className="text-red-500 font-bold" aria-hidden="true">
            *
          </span>
          <span className="sr-only">(required)</span>
        </label>
        <input
          ref={fullNameRef}
          id="fullName"
          name="fullName"
          type="text"
          required
          value={formData.fullName}
          onChange={handleChange}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
          className={`w-full rounded-lg border bg-white dark:bg-zinc-900 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 transition-colors focus:outline-none focus-visible:ring-2 disabled:opacity-50 ${
            errors.fullName
              ? "border-red-500 focus-visible:ring-red-500/30"
              : "border-zinc-300 dark:border-zinc-700 focus-visible:border-zinc-950 dark:focus-visible:border-zinc-100 focus-visible:ring-zinc-950/10 dark:focus-visible:ring-white/10"
          }`}
          placeholder="e.g. Alex Rivera"
        />
        {errors.fullName && (
          <p
            id="fullName-error"
            className="text-xs font-medium text-red-600 dark:text-red-400 flex items-center gap-1.5 mt-0.5"
          >
            <svg
              className="w-3.5 h-3.5 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{errors.fullName}</span>
          </p>
        )}
      </div>

      {/* Email Field */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="email"
          className="text-sm font-medium text-zinc-900 dark:text-zinc-100 flex items-center gap-1 select-none"
        >
          Email
          <span className="text-red-500 font-bold" aria-hidden="true">
            *
          </span>
          <span className="sr-only">(required)</span>
        </label>
        <input
          ref={emailRef}
          id="email"
          name="email"
          type="email"
          required
          value={formData.email}
          onChange={handleChange}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={`w-full rounded-lg border bg-white dark:bg-zinc-900 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 transition-colors focus:outline-none focus-visible:ring-2 disabled:opacity-50 ${
            errors.email
              ? "border-red-500 focus-visible:ring-red-500/30"
              : "border-zinc-300 dark:border-zinc-700 focus-visible:border-zinc-950 dark:focus-visible:border-zinc-100 focus-visible:ring-zinc-950/10 dark:focus-visible:ring-white/10"
          }`}
          placeholder="e.g. alex@example.com"
        />
        {errors.email && (
          <p
            id="email-error"
            className="text-xs font-medium text-red-600 dark:text-red-400 flex items-center gap-1.5 mt-0.5"
          >
            <svg
              className="w-3.5 h-3.5 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{errors.email}</span>
          </p>
        )}
      </div>

      {/* Theme Field */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="theme"
          className="text-sm font-medium text-zinc-900 dark:text-zinc-100 flex items-center gap-1 select-none"
        >
          Theme
          <span className="text-red-500 font-bold" aria-hidden="true">
            *
          </span>
          <span className="sr-only">(required)</span>
        </label>
        <div className="relative">
          <select
            ref={themeRef}
            id="theme"
            name="theme"
            required
            value={formData.theme}
            onChange={handleChange}
            aria-invalid={Boolean(errors.theme)}
            aria-describedby={errors.theme ? "theme-error" : undefined}
            className={`w-full appearance-none rounded-lg border bg-white dark:bg-zinc-900 pl-3.5 pr-10 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 transition-colors focus:outline-none focus-visible:ring-2 disabled:opacity-50 ${
              errors.theme
                ? "border-red-500 focus-visible:ring-red-500/30"
                : "border-zinc-300 dark:border-zinc-700 focus-visible:border-zinc-950 dark:focus-visible:border-zinc-100 focus-visible:ring-zinc-950/10 dark:focus-visible:ring-white/10"
            }`}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-zinc-500 dark:text-zinc-400">
            <svg
              className="h-4 w-4 fill-current"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
        {errors.theme && (
          <p
            id="theme-error"
            className="text-xs font-medium text-red-600 dark:text-red-400 flex items-center gap-1.5 mt-0.5"
          >
            <svg
              className="w-3.5 h-3.5 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{errors.theme}</span>
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-zinc-900 hover:bg-zinc-800 dark:text-zinc-950 dark:bg-white dark:hover:bg-zinc-200 rounded-lg transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-white disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <svg
              className="animate-spin h-4 w-4 text-current"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Saving...</span>
          </>
        ) : (
          <span>Save Settings</span>
        )}
      </button>
    </form>
  );
}
