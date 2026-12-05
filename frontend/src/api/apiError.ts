import type { FieldErrors } from "@/types";

export class ApiError extends Error {
  status: number;
  errors?: FieldErrors;

  constructor(status: number, message: string, errors?: FieldErrors) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

// Turns any thrown error into what a form needs:
// per-field messages, plus a general message only when there are no field messages
export function splitApiError(err: unknown): {
  fieldErrors: FieldErrors;
  formError: string;
} {
  if (err instanceof ApiError) {
    const fieldErrors = err.errors ?? {};
    const hasFields = Object.keys(fieldErrors).length > 0;
    return { fieldErrors, formError: hasFields ? "" : err.message };
  }
  return {
    fieldErrors: {},
    formError: "Something went wrong. Please try again.",
  };
}

export function getErrorMessage(err: unknown): string {
  return err instanceof Error
    ? err.message
    : "Something went wrong. Please try again.";
}
