"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { UserSettings, DEFAULT_SETTINGS } from "@/types/settings";

const LOCAL_STORAGE_KEY = "app_user_settings_v1";

export default function Home() {
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    try {
      const stored = typeof window !== "undefined" ? localStorage.getItem(LOCAL_STORAGE_KEY) : null;
      if (stored) {
        const parsed = JSON.parse(stored);
        queueMicrotask(() => {
          setSettings(parsed);
        });
      }
    } catch (e) {
      console.warn("Failed to load stored settings:", e);
    }

    const handleSettingsUpdate = (e: CustomEvent<UserSettings>) => {
      if (e.detail) {
        setSettings(e.detail);
      }
    };

    window.addEventListener("app_settings_updated", handleSettingsUpdate as EventListener);
    return () => {
      window.removeEventListener("app_settings_updated", handleSettingsUpdate as EventListener);
    };
  }, []);

  return (
    <div className="flex flex-col flex-1 items-center justify-start max-w-5xl w-full mx-auto px-4 sm:px-6 py-12 space-y-10">
      {/* Hero section */}
      <div className="text-center sm:text-left w-full space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/60 text-xs font-medium text-zinc-800 dark:text-zinc-200">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          System Operational & Ready
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
          Welcome back, {settings.fullName}
        </h1>
        <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          Manage your workspace preferences, profile information, notifications, and security controls from one central location.
        </p>
        <div className="pt-2 flex flex-wrap gap-4">
          <Link
            href="/settings"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-zinc-950 hover:bg-zinc-800 dark:text-zinc-950 dark:bg-white dark:hover:bg-zinc-200 rounded-xl transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-zinc-950 dark:focus:ring-white"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>Open Settings Form</span>
          </Link>
        </div>
      </div>

      {/* Active Settings Summary Cards */}
      <div className="w-full space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
          Current Active Settings Overview
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800/80 shadow-sm space-y-2">
            <span className="text-xs uppercase font-semibold text-zinc-400 dark:text-zinc-500">
              Account Profile
            </span>
            <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100 truncate">
              {settings.fullName}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
              @{settings.username} • {settings.email}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800/80 shadow-sm space-y-2">
            <span className="text-xs uppercase font-semibold text-zinc-400 dark:text-zinc-500">
              Notifications
            </span>
            <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
              {settings.emailNotifications ? "Enabled" : "Disabled"}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 capitalize">
              {settings.digestFrequency} digest • Push {settings.pushNotifications ? "On" : "Off"}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800/80 shadow-sm space-y-2">
            <span className="text-xs uppercase font-semibold text-zinc-400 dark:text-zinc-500">
              Theme & Layout
            </span>
            <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100 capitalize">
              {settings.theme} Mode
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 capitalize">
              {settings.compactView ? "Compact" : "Standard"} view • {settings.fontSize} font
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800/80 shadow-sm space-y-2">
            <span className="text-xs uppercase font-semibold text-zinc-400 dark:text-zinc-500">
              Security
            </span>
            <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
              2FA: {settings.twoFactorAuth ? "Active" : "Inactive"}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 capitalize">
              Visibility: {settings.profileVisibility}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
