import { Metadata } from "next";
import { SettingsForm } from "@/components/settings/SettingsForm";

export const metadata: Metadata = {
  title: "Account Settings | App",
  description: "Manage your profile, notification preferences, system appearance, and security settings.",
};

export default function SettingsPage() {
  return (
    <div className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header section */}
      <div className="border-b border-zinc-200 dark:border-zinc-800 pb-5">
        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-2">
          <span>Application</span>
          <span>/</span>
          <span className="text-zinc-900 dark:text-zinc-100 font-medium">Settings</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
          Account Settings
        </h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl">
          Customize your profile, notification triggers, theme preferences, and security permissions.
        </p>
      </div>

      {/* Main Settings Form Container */}
      <SettingsForm />
    </div>
  );
}
