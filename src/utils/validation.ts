import { SettingsFormData, SettingsFormErrors } from "@/types/settings";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateSettings(data: SettingsFormData): SettingsFormErrors {
  const errors: SettingsFormErrors = {};

  const trimmedName = data.fullName.trim();
  if (!trimmedName) {
    errors.fullName = "Full Name is required.";
  } else if (trimmedName.length < 2) {
    errors.fullName = "Full Name must contain at least 2 non-whitespace characters.";
  }

  const trimmedEmail = data.email.trim();
  if (!trimmedEmail) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.theme || !["light", "dark", "system"].includes(data.theme)) {
    errors.theme = "Please select a valid theme option.";
  }

  return errors;
}
