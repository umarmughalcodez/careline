export type TeamProfile = {
  name: string;
  role: string;
  biography: string;
  photo?: string;
};

export const teamProfiles: readonly TeamProfile[] = [];

export const businessContact = {
  email: "contact@careline.com",
} as const;
