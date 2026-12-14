import axios, { type AxiosRequestConfig } from "axios";
import { getStoredToken } from "@/services/tokenStorage";
import { HttpServiceError, type BackendErrorResponse } from "@/types/api";

function resolveApiBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (configured) {
    return configured;
  }
  if (
    typeof window !== "undefined" &&
    window.location.hostname !== "localhost" &&
    window.location.hostname !== "127.0.0.1"
  ) {
    return "";
  }
  return "http://localhost:8080";
}

export const apiClient = axios.create({
  baseURL: resolveApiBaseUrl(),
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

function handleAxiosError(error: unknown): never {
  if (axios.isCancel(error)) {
    throw error;
  }

  if (axios.isAxiosError<BackendErrorResponse>(error)) {
    const status = error.response?.status ?? 500;
    const data = error.response?.data;
    const message =
      data?.message ||
      data?.error ||
      (status === 401
        ? "Please sign in to continue."
        : "Request failed. Please try again.");
    const fieldErrors = data?.fieldErrors ?? {};
    throw new HttpServiceError(message, status, fieldErrors);
  }

  throw new HttpServiceError("Unable to reach server. Please try again.", 500);
}

export async function getJson<TResponse>(
  url: string,
  config?: AxiosRequestConfig,
): Promise<TResponse> {
  try {
    const response = await apiClient.get<TResponse>(url, config);
    return response.data;
  } catch (error: unknown) {
    handleAxiosError(error);
  }
}

export async function postJson<TRequest, TResponse>(
  url: string,
  payload?: TRequest,
  config?: AxiosRequestConfig,
): Promise<TResponse> {
  try {
    const response = await apiClient.post<TResponse>(url, payload, config);
    return response.data;
  } catch (error: unknown) {
    handleAxiosError(error);
  }
}

export async function putJson<TRequest, TResponse>(
  url: string,
  payload: TRequest,
  config?: AxiosRequestConfig,
): Promise<TResponse> {
  try {
    const response = await apiClient.put<TResponse>(url, payload, config);
    return response.data;
  } catch (error: unknown) {
    handleAxiosError(error);
  }
}

export async function patchJson<TRequest, TResponse>(
  url: string,
  payload?: TRequest,
  config?: AxiosRequestConfig,
): Promise<TResponse> {
  try {
    const response = await apiClient.patch<TResponse>(url, payload, config);
    return response.data;
  } catch (error: unknown) {
    handleAxiosError(error);
  }
}

export async function deleteRequest(
  url: string,
  config?: AxiosRequestConfig,
): Promise<void> {
  try {
    await apiClient.delete(url, config);
  } catch (error: unknown) {
    handleAxiosError(error);
  }
}
