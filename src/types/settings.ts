export type ThemeOption = 'system' | 'light' | 'dark';
export type DigestFrequency = 'realtime' | 'daily' | 'weekly' | 'never';
export type FontSizeOption = 'small' | 'medium' | 'large';
export type VisibilityOption = 'public' | 'contacts' | 'private';

export interface UserSettings {
  // Profile
  fullName: string;
  username: string;
  email: string;
  bio: string;
  timezone: string;
  
  // Notifications
  emailNotifications: boolean;
  pushNotifications: boolean;
  marketingEmails: boolean;
  digestFrequency: DigestFrequency;

  // Preferences / Display
  theme: ThemeOption;
  compactView: boolean;
  fontSize: FontSizeOption;

  // Security
  twoFactorAuth: boolean;
  profileVisibility: VisibilityOption;
}

export type ValidationErrors = Partial<Record<keyof UserSettings, string>>;

export const DEFAULT_SETTINGS: UserSettings = {
  fullName: "Alex Rivera",
  username: "alexrivera",
  email: "alex.rivera@example.com",
  bio: "Senior Product Designer & Developer crafting accessible web experiences.",
  timezone: "UTC-05:00 (Eastern Time)",
  emailNotifications: true,
  pushNotifications: false,
  marketingEmails: false,
  digestFrequency: "daily",
  theme: "system",
  compactView: false,
  fontSize: "medium",
  twoFactorAuth: true,
  profileVisibility: "public",
};
