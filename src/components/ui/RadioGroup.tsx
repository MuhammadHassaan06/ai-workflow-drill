"use client";

import React, { useId } from "react";

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
}

export interface RadioGroupProps {
  label: string;
  name: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  helperText?: string;
  error?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  label,
  name,
  options,
  value,
  onChange,
  helperText,
  error,
}) => {
  const generatedId = useId();
  const labelId = `${generatedId}-label`;

  return (
    <fieldset className="flex flex-col gap-2 w-full">
      <legend
        id={labelId}
        className="text-sm font-medium text-zinc-900 dark:text-zinc-100 select-none mb-1"
      >
        {label}
      </legend>

      <div
        role="radiogroup"
        aria-labelledby={labelId}
        className="grid grid-cols-1 sm:grid-cols-3 gap-3"
      >
        {options.map((opt) => {
          const isSelected = value === opt.value;
          const optionId = `${generatedId}-${opt.value}`;

          return (
            <label
              key={opt.value}
              htmlFor={optionId}
              className={`flex flex-col p-3.5 rounded-xl border cursor-pointer transition-all ${
                isSelected
                  ? "border-zinc-900 bg-zinc-50 dark:border-white dark:bg-zinc-800/60 ring-1 ring-zinc-900 dark:ring-white"
                  : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 hover:border-zinc-300 dark:hover:border-zinc-700"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  {opt.label}
                </span>
                <input
                  type="radio"
                  id={optionId}
                  name={name}
                  value={opt.value}
                  checked={isSelected}
                  onChange={() => onChange(opt.value)}
                  className="h-4 w-4 text-zinc-900 dark:text-white border-zinc-300 dark:border-zinc-700 focus:ring-zinc-950 dark:focus:ring-white"
                />
              </div>
              {opt.description && (
                <span className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  {opt.description}
                </span>
              )}
            </label>
          );
        })}
      </div>

      {error ? (
        <p className="text-xs text-red-600 dark:text-red-400 font-medium mt-0.5">
          {error}
        </p>
      ) : helperText ? (
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
          {helperText}
        </p>
      ) : null}
    </fieldset>
  );
};
