export interface BackendErrorResponse {
  status?: number;
  error?: string;
  message?: string;
  timestamp?: string;
  fieldErrors?: Record<string, string>;
}

export class HttpServiceError extends Error {
  readonly status: number;
  readonly fieldErrors: Record<string, string>;

  constructor(
    message: string,
    status: number,
    fieldErrors: Record<string, string> = {},
  ) {
    super(message);
    this.name = "HttpServiceError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}
