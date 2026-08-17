"use client";

import React, { useState, useEffect, useRef } from "react";
import { UserSettings, DEFAULT_SETTINGS, ValidationErrors, ThemeOption, DigestFrequency, FontSizeOption, VisibilityOption } from "@/types/settings";
import { validateField, validateSettings } from "@/utils/validation";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Switch } from "@/components/ui/Switch";
import { RadioGroup } from "@/components/ui/RadioGroup";
import { Alert } from "@/components/ui/Alert";

const LOCAL_STORAGE_KEY = "app_user_settings_v1";

const TIMEZONE_OPTIONS = [
  { label: "UTC-08:00 (Pacific Time - US & Canada)", value: "UTC-08:00 (Pacific Time)" },
  { label: "UTC-05:00 (Eastern Time - US & Canada)", value: "UTC-05:00 (Eastern Time)" },
  { label: "UTC+00:00 (Greenwich Mean Time - London)", value: "UTC+00:00 (GMT)" },
  { label: "UTC+01:00 (Central European Time - Paris)", value: "UTC+01:00 (CET)" },
  { label: "UTC+05:00 (Pakistan Standard Time - Islamabad)", value: "UTC+05:00 (PST)" },
  { label: "UTC+08:00 (China Standard Time - Beijing)", value: "UTC+08:00 (CST)" },
  { label: "UTC+09:00 (Japan Standard Time - Tokyo)", value: "UTC+09:00 (JST)" },
];

const DIGEST_OPTIONS = [
  { label: "Real-time updates", value: "realtime" },
  { label: "Daily digest summary", value: "daily" },
  { label: "Weekly digest digest", value: "weekly" },
  { label: "Never send digests", value: "never" },
];

const FONT_SIZE_OPTIONS = [
  { label: "Small (14px)", value: "small" },
  { label: "Medium (16px - Default)", value: "medium" },
  { label: "Large (18px)", value: "large" },
];

export function SettingsForm() {
  const [savedSettings, setSavedSettings] = useState<UserSettings>(DEFAULT_SETTINGS);
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_SETTINGS);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof UserSettings, boolean>>>({});
  const [activeTab, setActiveTab] = useState<"profile" | "notifications" | "preferences" | "security">("profile");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [formErrorSummary, setFormErrorSummary] = useState<string | null>(null);

  const topAlertRef = useRef<HTMLDivElement>(null);

  // Load persisted settings on mount
  useEffect(() => {
    try {
      const stored = typeof window !== "undefined" ? localStorage.getItem(LOCAL_STORAGE_KEY) : null;
      if (stored) {
        const parsed = JSON.parse(stored);
        queueMicrotask(() => {
          setSavedSettings(parsed);
          setSettings(parsed);
        });
      }
    } catch (e) {
      console.warn("Failed to load settings from localStorage:", e);
    }
  }, []);

  const hasUnsavedChanges = JSON.stringify(settings) !== JSON.stringify(savedSettings);

  const handleFieldChange = <K extends keyof UserSettings>(field: K, value: UserSettings[K]) => {
    const updated = { ...settings, [field]: value };
    setSettings(updated);
    setSuccessMessage(null);
    setFormErrorSummary(null);

    // Live validation if touched
    if (touched[field]) {
      const fieldError = validateField(field, value);
      setErrors((prev) => ({
        ...prev,
        [field]: fieldError || undefined,
      }));
    }
  };

  const handleBlur = (field: keyof UserSettings) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldError = validateField(field, settings[field]);
    setErrors((prev) => ({
      ...prev,
      [field]: fieldError || undefined,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage(null);
    setFormErrorSummary(null);

    // Validate all fields
    const validationErrors = validateSettings(settings);
    const errorKeys = Object.keys(validationErrors) as Array<keyof UserSettings>;

    if (errorKeys.length > 0) {
      setErrors(validationErrors);
      setFormErrorSummary(`Please fix the ${errorKeys.length} error(s) in your settings form.`);

      // Touch all fields to show inline errors
      const allTouched = (Object.keys(settings) as Array<keyof UserSettings>).reduce(
        (acc, key) => ({ ...acc, [key]: true }),
        {}
      );
      setTouched(allTouched);

      // Focus top alert or first error element
      if (topAlertRef.current) {
        topAlertRef.current.focus();
      }
      return;
    }

    // Submit / Save
    setIsSubmitting(true);
    setTimeout(() => {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(settings));
        setSavedSettings(settings);
        setErrors({});
        setSuccessMessage("Your settings have been saved successfully!");
        
        // Dispatch custom window event so other parts of the app can react immediately
        window.dispatchEvent(new CustomEvent("app_settings_updated", { detail: settings }));
      } catch {
        setFormErrorSummary("An error occurred while saving settings to local storage.");
      } finally {
        setIsSubmitting(false);
      }
    }, 500);
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all settings to default values?")) {
      setSettings(DEFAULT_SETTINGS);
      setErrors({});
      setTouched({});
      setSuccessMessage("Settings reset to defaults (click Save Changes to apply).");
      setFormErrorSummary(null);
    }
  };

  const tabItems = [
    { id: "profile", label: "Profile", icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    )},
    { id: "notifications", label: "Notifications", icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    )},
    { id: "preferences", label: "Preferences", icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    )},
    { id: "security", label: "Security", icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    )},
  ] as const;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Top Banner Alert Area */}
      <div tabIndex={-1} ref={topAlertRef} className="outline-none">
        {formErrorSummary && (
          <Alert
            type="error"
            title="Form Validation Failed"
            message={formErrorSummary}
            onClose={() => setFormErrorSummary(null)}
          />
        )}
        {successMessage && (
          <Alert
            type="success"
            title="Success"
            message={successMessage}
            onClose={() => setSuccessMessage(null)}
          />
        )}
      </div>

      {/* Settings Navigation Tabs */}
      <div className="border-b border-zinc-200 dark:border-zinc-800">
        <nav
          role="tablist"
          aria-label="Settings categories"
          className="flex space-x-1 sm:space-x-4 overflow-x-auto pb-px"
        >
          {tabItems.map((tab) => {
            const isActive = activeTab === tab.id;
            // Check if this tab's fields have any errors
            const tabHasError =
              (tab.id === "profile" && (errors.fullName || errors.username || errors.email || errors.bio || errors.timezone)) ||
              (tab.id === "notifications" && errors.digestFrequency);

            return (
              <button
                key={tab.id}
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-950 dark:focus:ring-white rounded-t-md ${
                  isActive
                    ? "border-zinc-950 text-zinc-950 dark:border-white dark:text-white font-semibold"
                    : "border-transparent text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tabHasError && (
                  <span
                    className="w-2 h-2 rounded-full bg-red-500 inline-block"
                    title="This tab contains errors"
                    aria-label="Error indicator"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Settings Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-8">
        {/* Profile Tab Panel */}
        <div
          role="tabpanel"
          id="panel-profile"
          aria-labelledby="tab-profile"
          hidden={activeTab !== "profile"}
          className="space-y-6 bg-white dark:bg-zinc-900/60 p-6 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 shadow-sm"
        >
          <div>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Profile Information
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Update your account identity and contact details.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Full Name"
              required
              value={settings.fullName}
              onChange={(e) => handleFieldChange("fullName", e.target.value)}
              onBlur={() => handleBlur("fullName")}
              error={errors.fullName}
              helperText="Visible to members across your organization."
              placeholder="e.g. Alex Rivera"
              icon={
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              }
            />

            <Input
              label="Username"
              required
              value={settings.username}
              onChange={(e) => handleFieldChange("username", e.target.value)}
              onBlur={() => handleBlur("username")}
              error={errors.username}
              helperText="Letters, numbers, underscores, and hyphens."
              placeholder="e.g. alexrivera"
              icon={
                <span className="text-sm font-semibold">@</span>
              }
            />
          </div>

          <Input
            label="Email Address"
            type="email"
            required
            value={settings.email}
            onChange={(e) => handleFieldChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            error={errors.email}
            helperText="Used for system notifications and security alerts."
            placeholder="e.g. alex.rivera@example.com"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            }
          />

          <Textarea
            label="Short Bio"
            value={settings.bio}
            onChange={(e) => handleFieldChange("bio", e.target.value)}
            onBlur={() => handleBlur("bio")}
            error={errors.bio}
            maxLength={200}
            helperText="Brief summary of your role or interests."
            placeholder="Tell us a little bit about yourself..."
          />

          <Select
            label="Timezone"
            required
            value={settings.timezone}
            onChange={(e) => handleFieldChange("timezone", e.target.value)}
            onBlur={() => handleBlur("timezone")}
            error={errors.timezone}
            options={TIMEZONE_OPTIONS}
            helperText="Determines time stamps for your activity feed."
          />
        </div>

        {/* Notifications Tab Panel */}
        <div
          role="tabpanel"
          id="panel-notifications"
          aria-labelledby="tab-notifications"
          hidden={activeTab !== "notifications"}
          className="space-y-6 bg-white dark:bg-zinc-900/60 p-6 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 shadow-sm"
        >
          <div>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Notification Preferences
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Control how and when you receive communications from us.
            </p>
          </div>

          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            <Switch
              label="Email Notifications"
              description="Receive email alerts for important account updates, mentions, and activity."
              checked={settings.emailNotifications}
              onChange={(val) => handleFieldChange("emailNotifications", val)}
            />

            <Switch
              label="Push Notifications"
              description="Deliver real-time push notifications directly to your browser."
              checked={settings.pushNotifications}
              onChange={(val) => handleFieldChange("pushNotifications", val)}
            />

            <Switch
              label="Marketing & Newsletter Emails"
              description="Receive news about product updates, features, and tips."
              checked={settings.marketingEmails}
              onChange={(val) => handleFieldChange("marketingEmails", val)}
            />
          </div>

          <Select
            label="Digest Frequency"
            value={settings.digestFrequency}
            onChange={(e) => handleFieldChange("digestFrequency", e.target.value as DigestFrequency)}
            options={DIGEST_OPTIONS}
            helperText="Choose how often automated activity summaries are delivered."
            disabled={!settings.emailNotifications}
          />
        </div>

        {/* Preferences Tab Panel */}
        <div
          role="tabpanel"
          id="panel-preferences"
          aria-labelledby="tab-preferences"
          hidden={activeTab !== "preferences"}
          className="space-y-6 bg-white dark:bg-zinc-900/60 p-6 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 shadow-sm"
        >
          <div>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Interface Preferences
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Customize the look, feel, and layout of the application.
            </p>
          </div>

          <RadioGroup
            label="Interface Theme"
            name="theme"
            value={settings.theme}
            onChange={(val) => handleFieldChange("theme", val as ThemeOption)}
            options={[
              { value: "system", label: "System Default", description: "Follow your OS preference" },
              { value: "light", label: "Light Mode", description: "Clean high-contrast light background" },
              { value: "dark", label: "Dark Mode", description: "Easy on the eyes in low light" },
            ]}
          />

          <div className="pt-2 divide-y divide-zinc-200 dark:divide-zinc-800">
            <Switch
              label="Compact View Mode"
              description="Reduce padding and spacing across tables and list views."
              checked={settings.compactView}
              onChange={(val) => handleFieldChange("compactView", val)}
            />
          </div>

          <Select
            label="Font Size"
            value={settings.fontSize}
            onChange={(e) => handleFieldChange("fontSize", e.target.value as FontSizeOption)}
            options={FONT_SIZE_OPTIONS}
            helperText="Adjust reading text sizing across application views."
          />
        </div>

        {/* Security Tab Panel */}
        <div
          role="tabpanel"
          id="panel-security"
          aria-labelledby="tab-security"
          hidden={activeTab !== "security"}
          className="space-y-6 bg-white dark:bg-zinc-900/60 p-6 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 shadow-sm"
        >
          <div>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Security & Privacy
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Manage your authentication security and profile visibility settings.
            </p>
          </div>

          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            <Switch
              label="Two-Factor Authentication (2FA)"
              description="Require an authenticator code when logging in to safeguard your account."
              checked={settings.twoFactorAuth}
              onChange={(val) => handleFieldChange("twoFactorAuth", val)}
            />
          </div>

          <RadioGroup
            label="Profile Visibility"
            name="profileVisibility"
            value={settings.profileVisibility}
            onChange={(val) => handleFieldChange("profileVisibility", val as VisibilityOption)}
            options={[
              { value: "public", label: "Public", description: "Anyone can see your profile details" },
              { value: "contacts", label: "Contacts Only", description: "Only verified team members can view" },
              { value: "private", label: "Private", description: "Hidden from search and member directories" },
            ]}
          />
        </div>

        {/* Bottom Form Actions Toolbar */}
        <div className="flex items-center justify-between gap-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            {hasUnsavedChanges && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-1 rounded-full border border-amber-200 dark:border-amber-800/50">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                Unsaved changes
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              disabled={isSubmitting}
              className="px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-950 dark:focus:ring-white disabled:opacity-50"
            >
              Reset Defaults
            </button>

            <button
              type="submit"
              disabled={isSubmitting || !hasUnsavedChanges}
              className="inline-flex items-center justify-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-zinc-900 hover:bg-zinc-800 dark:text-zinc-950 dark:bg-white dark:hover:bg-zinc-200 rounded-lg transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-zinc-950 dark:focus:ring-white disabled:opacity-40 disabled:cursor-not-allowed min-w-[130px]"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-1 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Saving...</span>
                </>
              ) : (
                <span>Save Changes</span>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
