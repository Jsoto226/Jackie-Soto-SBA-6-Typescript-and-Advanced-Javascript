// Creates a custom error class to identify errors
// related to API requests.

export class APIError extends Error {
    constructor(message: string) {
      super(message);  
      this.name = "APIError";
    }

}