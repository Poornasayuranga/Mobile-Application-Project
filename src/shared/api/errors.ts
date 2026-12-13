import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

const DEFAULT_MESSAGE = 'Something went wrong. Please try again.';

export function isFetchBaseQueryError(
  error: unknown,
): error is FetchBaseQueryError {
  return typeof error === 'object' && error !== null && 'status' in error;
}

/** True when the server rejected our credentials or token. */
export function isAuthError(error: unknown): boolean {
  return (
    isFetchBaseQueryError(error) &&
    (error.status === 401 || error.status === 403)
  );
}

/** True when the request never got a response (offline, DNS, timeout). */
export function isNetworkError(error: unknown): boolean {
  return (
    isFetchBaseQueryError(error) &&
    (error.status === 'FETCH_ERROR' || error.status === 'TIMEOUT_ERROR')
  );
}

/**
 * Reads the message out of an error body. Handles DummyJSON's
 * `{ message }` and REST Countries' `{ errors: [{ message }] }`.
 */
function readServerMessage(data: unknown): string | null {
  if (typeof data !== 'object' || data === null) {
    return null;
  }
  const body = data as { message?: unknown; errors?: unknown };
  if (typeof body.message === 'string' && body.message) {
    return body.message;
  }
  if (Array.isArray(body.errors)) {
    const first = body.errors[0] as { message?: unknown } | undefined;
    if (typeof first?.message === 'string' && first.message) {
      return first.message;
    }
  }
  return null;
}

/**
 * Turns any RTK Query or thrown error into a sentence we can show the user.
 */
export function getErrorMessage(
  error: unknown,
  fallback: string = DEFAULT_MESSAGE,
): string {
  if (isFetchBaseQueryError(error)) {
    switch (error.status) {
      case 'FETCH_ERROR':
        return "Can't reach the server. Check your internet connection and try again.";
      case 'TIMEOUT_ERROR':
        return 'The server took too long to respond. Please try again.';
      case 'PARSING_ERROR':
        return 'The server sent an unexpected response. Please try again.';
      case 'CUSTOM_ERROR':
        return error.error || fallback;
      case 429:
        return 'Too many requests. Wait a few seconds and try again.';
      default:
        break;
    }
    const message = readServerMessage(error.data);
    if (message) {
      return message;
    }
    if (typeof error.status === 'number' && error.status >= 500) {
      return 'The server is having trouble right now. Please try again later.';
    }
    if (error.status === 404) {
      return 'We couldn’t find what you were looking for.';
    }
    return fallback;
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  if (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof error.message === 'string'
  ) {
    return error.message;
  }
  return fallback;
}
