import { postJson } from "@/services/httpClient";
import {
  resolvePostAuthDestination,
  type AuthResponseDto,
  type AuthSession,
  type LoginPayload,
  type LoginRequestDto,
  type RegisterPayload,
  type RegisterRequestDto,
} from "@/types/auth";

function mapAuthDtoToSession(
  dto: AuthResponseDto,
  redirectPath: string | null | undefined,
  actionMessage: string,
): AuthSession {
  const redirectTo = resolvePostAuthDestination(dto.role, redirectPath);
  return {
    token: dto.token,
    user: {
      id: String(dto.userId),
      fullName: dto.fullName,
      email: dto.email,
      role: dto.role,
    },
    redirectTo,
    message: `${actionMessage} Redirecting to ${redirectTo}...`,
  };
}

export async function loginUser(payload: LoginPayload): Promise<AuthSession> {
  const dto = await postJson<LoginRequestDto, AuthResponseDto>(
    "/api/auth/login",
    {
      email: payload.email,
      password: payload.password,
    },
  );

  return mapAuthDtoToSession(dto, payload.redirectPath, "Signed in.");
}

export async function registerUser(
  payload: RegisterPayload,
): Promise<AuthSession> {
  const dto = await postJson<RegisterRequestDto, AuthResponseDto>(
    "/api/auth/register",
    {
      fullName: payload.fullName,
      email: payload.email,
      password: payload.password,
      role: payload.role,
    },
  );

  return mapAuthDtoToSession(
    dto,
    payload.redirectPath,
    `Account created (${dto.role}).`,
  );
}
