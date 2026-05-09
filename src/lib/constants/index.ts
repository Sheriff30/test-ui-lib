export const ALLOWED_PREFIXES = ['en', 'ar'] as const;
export type AllowedPrefix = (typeof ALLOWED_PREFIXES)[number];
export const DEFAULT_LANGUAGE: AllowedPrefix = 'en';

export const ROLES = {
  Admin: 'admin',
  Operator: 'operator',
  User: 'user',
  Guest: 'guest',
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];
