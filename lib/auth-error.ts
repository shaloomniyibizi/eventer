export type AuthError = {
  code: string;
  message: string;
  details?: string;
};

export const AUTH_ERROR_CODES = {
  INVALID_CREDENTIALS: "INVALID_CREDENTIALS",
  USER_NOT_FOUND: "USER_NOT_FOUND",
  EMAIL_ALREADY_EXISTS: "EMAIL_ALREADY_EXISTS",
  WEAK_PASSWORD: "WEAK_PASSWORD",
  NETWORK_ERROR: "NETWORK_ERROR",
  SESSION_EXPIRED: "SESSION_EXPIRED",
  UNAUTHORIZED: "UNAUTHORIZED",
  InvalidSecret: "InvalidSecret",
  RATE_LIMITED: "RATE_LIMITED",
  UNKNOWN_ERROR: "UNKNOWN_ERROR",
} as const;

export const AUTH_ERROR_MESSAGES: Record<string, string> = {
  [AUTH_ERROR_CODES.INVALID_CREDENTIALS]:
    "Invalid email or password. Please try again.",
  [AUTH_ERROR_CODES.USER_NOT_FOUND]:
    "No account found with this email address.",
  [AUTH_ERROR_CODES.EMAIL_ALREADY_EXISTS]:
    "An account with this email already exists.",
  [AUTH_ERROR_CODES.WEAK_PASSWORD]:
    "Password must be at least 8 characters long.",
  [AUTH_ERROR_CODES.NETWORK_ERROR]:
    "Network error. Please check your connection and try again.",
  [AUTH_ERROR_CODES.InvalidSecret]: "Invalid secret. Please try again.",
  [AUTH_ERROR_CODES.SESSION_EXPIRED]:
    "Your session has expired. Please sign in again.",
  [AUTH_ERROR_CODES.UNAUTHORIZED]:
    "You are not authorized to perform this action.",
  [AUTH_ERROR_CODES.RATE_LIMITED]:
    "Too many attempts. Please wait a moment and try again.",
  [AUTH_ERROR_CODES.UNKNOWN_ERROR]:
    "An unexpected error occurred. Please try again.",
};

export function parseAuthError(error: any): AuthError {
  // Handle nested Convex Auth errors
  let errorMessage = "";
  if (error?.message) {
    errorMessage = error.message;
  } else if (error?.data?.message) {
    errorMessage = error.data.message;
  } else if (typeof error === "string") {
    errorMessage = error;
  }
  // Handle Convex Auth specific errors
  if (error?.message) {
    const message = error.message.toLowerCase();

    if (
      message.includes("invalid credentials") ||
      message.includes("wrong password") ||
      message.includes("invalidsecret")
    ) {
      return {
        code: AUTH_ERROR_CODES.INVALID_CREDENTIALS,
        message: AUTH_ERROR_MESSAGES[AUTH_ERROR_CODES.INVALID_CREDENTIALS],
        details: errorMessage,
      };
    }
    if (
      message.includes("session expired") ||
      message.includes("not authenticated")
    ) {
      return {
        code: AUTH_ERROR_CODES.SESSION_EXPIRED,
        message: AUTH_ERROR_MESSAGES[AUTH_ERROR_CODES.SESSION_EXPIRED],
        details: errorMessage,
      };
    }
    if (
      message.includes("already exists") ||
      message.includes("duplicate") ||
      (message.includes("account") && message.includes("already exists"))
    ) {
      return {
        code: AUTH_ERROR_CODES.EMAIL_ALREADY_EXISTS,
        message: AUTH_ERROR_MESSAGES[AUTH_ERROR_CODES.EMAIL_ALREADY_EXISTS],
        details: errorMessage,
      };
    }

    if (message.includes("user not found") || message.includes("no user")) {
      return {
        code: AUTH_ERROR_CODES.USER_NOT_FOUND,
        message: AUTH_ERROR_MESSAGES[AUTH_ERROR_CODES.USER_NOT_FOUND],
        details: errorMessage,
      };
    }

    if (message.includes("already exists") || message.includes("duplicate")) {
      return {
        code: AUTH_ERROR_CODES.EMAIL_ALREADY_EXISTS,
        message: AUTH_ERROR_MESSAGES[AUTH_ERROR_CODES.EMAIL_ALREADY_EXISTS],
        details: errorMessage,
      };
    }

    if (
      message.includes("password") &&
      (message.includes("weak") || message.includes("short"))
    ) {
      return {
        code: AUTH_ERROR_CODES.WEAK_PASSWORD,
        message: AUTH_ERROR_MESSAGES[AUTH_ERROR_CODES.WEAK_PASSWORD],
        details: errorMessage,
      };
    }

    if (message.includes("network") || message.includes("fetch")) {
      return {
        code: AUTH_ERROR_CODES.NETWORK_ERROR,
        message: AUTH_ERROR_MESSAGES[AUTH_ERROR_CODES.NETWORK_ERROR],
        details: errorMessage,
      };
    }

    if (message.includes("rate limit") || message.includes("too many")) {
      return {
        code: AUTH_ERROR_CODES.RATE_LIMITED,
        message: AUTH_ERROR_MESSAGES[AUTH_ERROR_CODES.RATE_LIMITED],
        details: errorMessage,
      };
    }

    if (message.includes("unauthorized") || message.includes("forbidden")) {
      return {
        code: AUTH_ERROR_CODES.UNAUTHORIZED,
        message: AUTH_ERROR_MESSAGES[AUTH_ERROR_CODES.UNAUTHORIZED],
        details: errorMessage,
      };
    }
  }

  // Handle network errors
  if (error instanceof TypeError && error.message.includes("fetch")) {
    return {
      code: AUTH_ERROR_CODES.NETWORK_ERROR,
      message: AUTH_ERROR_MESSAGES[AUTH_ERROR_CODES.NETWORK_ERROR],
      details: error.message,
    };
  }

  // Default to unknown error
  return {
    code: AUTH_ERROR_CODES.UNKNOWN_ERROR,
    message: AUTH_ERROR_MESSAGES[AUTH_ERROR_CODES.UNKNOWN_ERROR],
    details: errorMessage || error?.message || "Unknown error occurred",
  };
}

export function validateEmail(email: string): string | null {
  if (!email) return "Email is required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "Please enter a valid email address";
  }
  return null;
}

export function validatePassword(password: string): string | null {
  if (!password) return "Password is required";
  if (password.length < 8) return "Password must be at least 8 characters long";
  return null;
}
