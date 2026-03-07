export class AppError extends Error {
  constructor(message, errorType) {
    super(message);
    this.errorType = errorType;
  }
}

export function reportError(errorData) {
  fetch("/api/errors", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(errorData)
  }).catch(() => {});
}