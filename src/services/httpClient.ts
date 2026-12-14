import { HttpServiceError, type ApiErrorPayload } from "@/types/api";

function isApiErrorPayload(value: unknown): value is ApiErrorPayload {
  return (
    typeof value === "object" &&
    value !== null &&
    "error" in value &&
    typeof (value as ApiErrorPayload).error === "string"
  );
}

async function requestJson<TResponse>(
  url: string,
  init: RequestInit,
): Promise<TResponse> {
  const response = await fetch(url, init);
  const data: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const message = isApiErrorPayload(data)
      ? data.error
      : "Request failed. Please try again.";
    const fieldErrors = isApiErrorPayload(data) ? data.fieldErrors : undefined;
    throw new HttpServiceError(message, response.status, fieldErrors);
  }

  return data as TResponse;
}

export async function getJson<TResponse>(
  url: string,
  signal?: AbortSignal,
): Promise<TResponse> {
  return requestJson<TResponse>(url, { method: "GET", signal });
}

export async function postJson<TRequest, TResponse>(
  url: string,
  payload?: TRequest,
): Promise<TResponse> {
  const hasPayload = payload !== undefined;
  return requestJson<TResponse>(url, {
    method: "POST",
    headers: hasPayload ? { "Content-Type": "application/json" } : undefined,
    body: hasPayload ? JSON.stringify(payload) : undefined,
  });
}

export async function deleteJson<TResponse>(url: string): Promise<TResponse> {
  return requestJson<TResponse>(url, { method: "DELETE" });
}
