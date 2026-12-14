export type UserRole = "ATTENDEE" | "ORGANIZER";

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
}

export interface AuthResponseDto {
  token: string;
  userId: number;
  fullName: string;
  email: string;
  role: UserRole;
}

export interface LoginPayload {
  email: string;
  password: string;
  redirectPath?: string | null;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
  role: UserRole;
  redirectPath?: string | null;
}

export interface LoginRequestDto {
  email: string;
  password: string;
}

export interface RegisterRequestDto {
  fullName: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface AuthSession {
  token: string;
  user: AuthUser;
  redirectTo: string;
  message: string;
}

export type LoginFieldName = "email" | "password";
export type RegisterFieldName = "fullName" | "email" | "password" | "role";

export type FieldErrors<TField extends string> = Partial<Record<TField, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;
const MIN_FULL_NAME_LENGTH = 2;

export function isUserRole(value: unknown): value is UserRole {
  return value === "ATTENDEE" || value === "ORGANIZER";
}

/** Prevents open redirects by allowing only relative app paths. */
export function resolveSafeRedirectPath(
  candidate: string | null | undefined,
  fallback: string,
): string {
  if (!candidate) {
    return fallback;
  }

  const trimmed = candidate.trim();
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  return fallback;
}

export function extractSafeRedirectParam(
  param: string | string[] | undefined,
): string | null {
  const raw = Array.isArray(param) ? param[0] : param;
  if (!raw) {
    return null;
  }
  return resolveSafeRedirectPath(raw, "") || null;
}

export function resolvePostAuthDestination(
  role: UserRole,
  redirectPath?: string | null,
): string {
  const fallback = role === "ORGANIZER" ? "/organizer" : "/dashboard";
  return resolveSafeRedirectPath(redirectPath, fallback);
}

export function validateEmailAndPassword(
  email: string,
  password: string,
): FieldErrors<LoginFieldName> {
  const errors: FieldErrors<LoginFieldName> = {};
  const normalizedEmail = email.trim();

  if (!normalizedEmail || !EMAIL_PATTERN.test(normalizedEmail)) {
    errors.email = "Enter a valid email address.";
  }

  if (!password || password.length < MIN_PASSWORD_LENGTH) {
    errors.password = "Password must be at least 8 characters.";
  }

  return errors;
}

export function validateRegisterFields(
  fullName: string,
  email: string,
  password: string,
  role: unknown,
): FieldErrors<RegisterFieldName> {
  const errors: FieldErrors<RegisterFieldName> = validateEmailAndPassword(
    email,
    password,
  );
  const normalizedName = fullName.trim();

  if (!normalizedName || normalizedName.length < MIN_FULL_NAME_LENGTH) {
    errors.fullName = "Enter your full name.";
  }

  if (!isUserRole(role)) {
    errors.role = "Select a valid account role.";
  }

  return errors;
}

export function hasFieldErrors<TField extends string>(
  errors: FieldErrors<TField>,
): boolean {
  return Object.values(errors).some((message) => Boolean(message));
}
