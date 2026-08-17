"use client";

import React, { useId } from "react";

export interface SwitchProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  id?: string;
}

export const Switch: React.FC<SwitchProps> = ({
  label,
  description,
  checked,
  onChange,
  disabled = false,
  id: customId,
}) => {
  const generatedId = useId();
  const switchId = customId || generatedId;
  const descriptionId = `${switchId}-desc`;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (!disabled) {
        onChange(!checked);
      }
    }
  };

  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <div className="flex flex-col">
        <label
          htmlFor={switchId}
          className={`text-sm font-medium select-none cursor-pointer ${
            disabled
              ? "text-zinc-400 dark:text-zinc-600 cursor-not-allowed"
              : "text-zinc-900 dark:text-zinc-100"
          }`}
        >
          {label}
        </label>
        {description && (
          <p
            id={descriptionId}
            className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5"
          >
            {description}
          </p>
        )}
      </div>

      <button
        type="button"
        id={switchId}
        role="switch"
        aria-checked={checked}
        aria-describedby={description ? descriptionId : undefined}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        onKeyDown={handleKeyDown}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:ring-offset-2 dark:focus:ring-white dark:focus:ring-offset-zinc-950 disabled:cursor-not-allowed disabled:opacity-50 ${
          checked
            ? "bg-zinc-900 dark:bg-white"
            : "bg-zinc-200 dark:bg-zinc-700"
        }`}
      >
        <span className="sr-only">{label}</span>
        <span
          aria-hidden="true"
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white dark:bg-zinc-950 shadow-md ring-0 transition duration-200 ease-in-out ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
};
