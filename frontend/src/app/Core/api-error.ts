import { HttpErrorResponse } from '@angular/common/http';

// Reads the error shapes returned by the API: validation errors, ProblemDetails and { message }
export function apiErrorMessage(err: HttpErrorResponse, fallback: string): string {
  // Status 0: the request never got a response (API stopped, certificate or CORS problem)
  if (err.status === 0) return 'We could not reach the server. Check that it is running, then try again.';

  const body = err.error;
  if (body?.errors) {
    return Object.values(body.errors as Record<string, string[]>)
      .flat()
      .join(' ');
  }
  return body?.detail ?? body?.message ?? body?.error ?? fallback;
}
