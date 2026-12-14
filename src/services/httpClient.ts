import { HttpServiceError, type ApiErrorPayload } from "@/types/api";

function isApiErrorPayload(value: unknown): value is ApiErrorPayload {
  return (
    typeof value === "object" &&
    value !== null &&
    "error" in value &&
    typeof (value as ApiErrorPayload).error === "string"
  );
}

export async function postJson<TRequest, TResponse>(
  url: string,
  payload: TRequest,
): Promise<TResponse> {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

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

