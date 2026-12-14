// Creates a custom error class to identify errors
// related to API requests.

export class APIError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "APIError";
  }
}
export function handleError(error: unknown): void {
  if (error instanceof APIError) {
    console.error("API Error", error.message);
  } else {
    console.error("An unexpected error occurred:", error);
  }
}
