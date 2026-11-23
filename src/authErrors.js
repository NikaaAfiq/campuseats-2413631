const MESSAGES = {
  "auth/invalid-credential": "Invalid email or password.",
  "auth/invalid-email": "Invalid email address.",
  "auth/email-already-in-use": "Email already in use. Log in instead.",
  "auth/weak-password": "Password is too weak. Use at least 6 characters.",
  "auth/too-many-requests": "Too many requests. Try again later.",
  "auth/popup-closed-by-user": "Google sign-in cancelled. Please try again.",
  "auth/popup-blocked":
    "Your browser blocked the Google sign-in popup. Please allow popups and try again.",
  "auth/network-request-failed":
    "Network error. Please check your internet connection and try again.",
};

export function getErrorMessage(errorCode) {
  return MESSAGES[errorCode] || "An unknown error occurred. Please try again.";
}
