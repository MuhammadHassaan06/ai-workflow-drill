export type ThemeOption = "light" | "dark" | "system";

export interface SettingsFormData {
  fullName: string;
  email: string;
  theme: ThemeOption;
}

export type SettingsFormErrors = Partial<Record<keyof SettingsFormData, string>>;
