export class AppError extends Error {
  constructor(message, errorType) {
    super(message);
    this.errorType = errorType;
  }
}