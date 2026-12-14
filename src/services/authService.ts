import { postJson } from "@/services/httpClient";
import type {
  AuthSessionResponse,
  LoginPayload,
  RegisterPayload,
} from "@/types/auth";

export async function loginUser(
  payload: LoginPayload,
): Promise<AuthSessionResponse> {
  return postJson<LoginPayload, AuthSessionResponse>(
    "/api/auth/login",
    payload,
  );
}

export async function registerUser(
  payload: RegisterPayload,
): Promise<AuthSessionResponse> {
  return postJson<RegisterPayload, AuthSessionResponse>(
    "/api/auth/register",
    payload,
  );
}

