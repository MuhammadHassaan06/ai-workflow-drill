import { UserSettings, ValidationErrors } from "@/types/settings";

/**
 * Validates a single field in the UserSettings form.
 */
export function validateField<K extends keyof UserSettings>(
  field: K,
  value: UserSettings[K]
): string | null {
  switch (field) {
    case "fullName": {
      const strVal = String(value).trim();
      if (!strVal) return "Full name is required.";
      if (strVal.length < 2) return "Full name must be at least 2 characters.";
      if (strVal.length > 50) return "Full name cannot exceed 50 characters.";
      return null;
    }

    case "username": {
      const strVal = String(value).trim();
      if (!strVal) return "Username is required.";
      if (strVal.length < 3) return "Username must be at least 3 characters.";
      if (strVal.length > 20) return "Username cannot exceed 20 characters.";
      if (!/^[a-zA-Z0-9_-]+$/.test(strVal)) {
        return "Username can only contain letters, numbers, underscores, and hyphens.";
      }
      return null;
    }

    case "email": {
      const strVal = String(value).trim();
      if (!strVal) return "Email address is required.";
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(strVal)) {
        return "Please enter a valid email address (e.g. name@example.com).";
      }
      return null;
    }

    case "bio": {
      const strVal = String(value || "");
      if (strVal.length > 200) {
        return `Bio cannot exceed 200 characters (currently ${strVal.length}).`;
      }
      return null;
    }

    case "timezone": {
      if (!value) return "Please select a preferred timezone.";
      return null;
    }

    default:
      return null;
  }
}

/**
 * Validates the complete UserSettings object.
 */
export function validateSettings(settings: UserSettings): ValidationErrors {
  const errors: ValidationErrors = {};

  (Object.keys(settings) as Array<keyof UserSettings>).forEach((field) => {
    const error = validateField(field, settings[field]);
    if (error) {
      errors[field] = error;
    }
  });

  return errors;
}
